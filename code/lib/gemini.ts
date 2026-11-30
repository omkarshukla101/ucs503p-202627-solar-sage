import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { MODELS } from "./models";
import { DETECT_SYSTEM, DETECT_USER, VISION_SYSTEM, VISION_USER } from "./prompts";
import { BBoxSchema, PanelAnalysisSchema, type BBox, type PanelAnalysis } from "./schema";

export const GATE_SYSTEM = `You are a pre-flight image classifier for a solar panel inspection pipeline.
Determine whether the image shows one or more photovoltaic (PV) solar panels.
Return strict JSON:
{
  "isSolarPanel": boolean,
  "confidence": 0.0-1.0,
  "reason": "short reason",
  "imageDescription": "short description of what is in the image"
}`;

export const GATE_USER = "Is this an image of a solar panel or photovoltaic array?";

export type DetectedPanel = {
  bbox: BBox;
  confidence: number;
};

const GateSchema = z.object({
  isSolarPanel: z.boolean(),
  confidence: z.number().min(0).max(1),
  reason: z.string().default(""),
  imageDescription: z.string().default(""),
});

const DetectResponseSchema = z.object({
  panels: z
    .array(
      z.object({
        bbox: BBoxSchema,
        confidence: z.number().min(0).max(1).default(0.8),
      })
    )
    .default([]),
});

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");
  return new GoogleGenAI({ apiKey });
}

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced) return JSON.parse(fenced[1].trim());
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }
    throw new Error("Could not parse JSON from Gemini response");
  }
}

// Per-call timeout so a slow/overloaded model can't stall the whole pipeline.
const CALL_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS) || 30_000;

// Circuit breaker: models that recently failed are skipped (until expiry) so
// every call in a batch doesn't re-pay the cost of a quota/overload error.
const modelCooldownUntil = new Map<string, number>();

function cooldownFor(msg: string): number {
  if (/\b404\b|NOT_FOUND/.test(msg)) return 60 * 60_000; // model unavailable for this key
  if (/\b429\b|RESOURCE_EXHAUSTED|quota/i.test(msg)) return 5 * 60_000; // quota exhausted
  if (/\b503\b|UNAVAILABLE|overloaded|high demand/i.test(msg)) return 60_000; // overloaded
  if (/timed out/i.test(msg)) return 60_000;
  return 0;
}

function orderedCandidates(): string[] {
  const all = Array.from(new Set([MODELS.visionPrimary(), ...MODELS.visionFallbacks()]));
  const now = Date.now();
  const healthy = all.filter((m) => (modelCooldownUntil.get(m) ?? 0) <= now);
  const cooling = all.filter((m) => (modelCooldownUntil.get(m) ?? 0) > now);
  // Still try cooling-down models last, in case every model is marked bad.
  return [...healthy, ...cooling];
}

/** Short, human-readable reason for a failed Gemini call (raw errors are JSON blobs). */
function describeFailure(msg: string): string {
  if (/\b429\b|RESOURCE_EXHAUSTED|quota/i.test(msg)) return "quota reached";
  if (/\b503\b|UNAVAILABLE|overloaded|high demand/i.test(msg)) return "overloaded";
  if (/timed out/i.test(msg)) return "timed out";
  if (/\b404\b|NOT_FOUND/.test(msg)) return "not available for this API key";
  if (/\b40[13]\b|API key|PERMISSION_DENIED|UNAUTHENTICATED/i.test(msg)) return "API key rejected";
  if (/JSON|parse/i.test(msg)) return "returned an unreadable response";
  return msg.length > 120 ? msg.slice(0, 120) + "…" : msg;
}

async function generateWithFallback(
  systemInstruction: string,
  userPrompt: string,
  imageBuffer: Buffer,
  mimeType: string
): Promise<{ text: string; model: string }> {
  const ai = getClient();
  const imageData = imageBuffer.toString("base64");
  const failures: string[] = [];

  // One attempt per model; any failure moves on to the next candidate.
  for (const model of orderedCandidates()) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);
    try {
      const res = await ai.models.generateContent({
        model,
        contents: [
          {
            role: "user",
            parts: [{ inlineData: { mimeType, data: imageData } }, { text: userPrompt }],
          },
        ],
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.2,
          abortSignal: controller.signal,
        },
      });
      const text = res.text ?? "";
      if (!text) throw new Error(`Empty response from ${model}`);
      modelCooldownUntil.delete(model);
      return { text, model };
    } catch (e) {
      const msg = controller.signal.aborted
        ? `${model} timed out after ${CALL_TIMEOUT_MS}ms`
        : e instanceof Error
          ? e.message
          : String(e);
      const cd = cooldownFor(msg);
      if (cd > 0) modelCooldownUntil.set(model, Date.now() + cd);
      failures.push(`${model}: ${describeFailure(msg)}`);
      console.warn(`[gemini] ${model} failed, trying next model: ${msg.slice(0, 160)}`);
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(
    `AI vision service unavailable (${failures.join("; ")}). Please try again in a minute.`
  );
}

export async function gatePanelImageWithMeta(buffer: Buffer, mimeType: string) {
  const { text, model } = await generateWithFallback(GATE_SYSTEM, GATE_USER, buffer, mimeType);
  const data = GateSchema.parse(extractJson(text));
  return { data, model };
}

export async function detectPanelsWithMeta(
  buffer: Buffer,
  mimeType: string
): Promise<{ data: DetectedPanel[]; model: string }> {
  const { text, model } = await generateWithFallback(DETECT_SYSTEM, DETECT_USER, buffer, mimeType);
  const parsed = DetectResponseSchema.parse(extractJson(text));
  return { data: parsed.panels, model };
}

export async function analyzePanelImageWithMeta(
  buffer: Buffer,
  mimeType: string,
  fileName: string
): Promise<{ data: PanelAnalysis; model: string }> {
  const { text, model } = await generateWithFallback(
    VISION_SYSTEM,
    VISION_USER(fileName),
    buffer,
    mimeType
  );
  const raw = extractJson(text) as Record<string, unknown>;
  if (!raw.fileName) raw.fileName = fileName;
  if (!raw.panelId) raw.panelId = `PNL-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const data = PanelAnalysisSchema.parse(raw);
  return { data, model };
}
