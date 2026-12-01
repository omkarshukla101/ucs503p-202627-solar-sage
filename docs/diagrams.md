# 📐 Diagrams

This section contains the system design diagrams for Solar Sage AI as built and deployed: a Next.js web application that inspects solar panel photos with Google Gemini and writes maintenance reports with GPT-OSS 120B on Groq.

Every image below is an editable draw.io file: open the PNG directly in [draw.io](https://app.diagrams.net) to change it.

## Use Case Diagram

The use case diagram shows what each actor can do with the system. The User uploads photos, runs AI inspections and works with the results (report, chat, repair simulator, comparison, timeline, history, export and sharing). A Report Viewer can only open shared reports. The Gemini Vision API and Groq LLM API take part as external systems. «include» marks steps an inspection always performs; «extend» marks optional behaviour.

![Use Case Diagram](solar_sage_use_case_diagram.png){ width="100%" loading=lazy }

---

## Data Flow Diagrams

### Level 0 — Context Diagram

The context diagram shows the whole application as a single process and the data it exchanges with four external entities: the User, the Report Viewer, the Gemini Vision API and the Groq LLM API.

![DFD Level 0](dfd%20diagrams/level0dfd.drawio.png){ width="100%" loading=lazy }

---

### Level 1 — Overall Pipeline

Level 1 splits the system into six processes: validate and normalise the upload, analyse panel images, synthesise the fleet report, explore the report, answer questions, and export or share. It also shows two data stores: the browser's inspection history and the share store.

![DFD Level 1](dfd%20diagrams/dfdlevel1.drawio.png){ width="100%" loading=lazy }

---

### Level 2 — Analyse Panel Images (Process 2.0)

Level 2 expands process 2.0 into five steps: the solar-panel gate check, panel detection, panel selection and cropping, inspection against the 21-defect taxonomy, and schema validation with panel IDs.

![DFD Level 2](dfd%20diagrams/level2dfd.drawio.png){ width="100%" loading=lazy }

---

## Activity Diagram

The activity diagram follows one batch of photos through the system, with swimlanes for the User, Browser, Next.js API, Gemini and Groq. It covers the rate-limit check, parallel gate and detection, per-panel inspection loops, and the fallback report when Groq is unavailable.

![Activity Diagram](solar_sage_activity_diagram.png){ width="100%" loading=lazy }

---

## Entity-Relationship (ER) Diagram

The ER diagram models the data behind an inspection in Chen notation. An Organisation runs Inspections. Each Inspection contains Panel Analyses (each with Defects), is summarised by one Fleet Report (with Top Risks and Recommendations), and can be shared as Share Links.

![Entity-Relationship (ER) Diagram](solar_sage_er_diagram_upscaled.png){ width="100%" loading=lazy }

---

## Class Diagram

The class diagram shows the main TypeScript modules, React components and Zod data types, with their attributes and methods as they appear in the code.

![Class Diagram](class_diagram.drawio.png){ width="100%" loading=lazy }

---

## Sequence Diagram

The sequence diagram shows one call to `POST /api/analyze`, from upload to saved report. It includes the `break`, `loop`, `par` and `alt` fragments for validation, per-image and per-panel work, and the Groq fallback.

![Sequence Diagram](sequencediagram.drawio.png){ width="100%" loading=lazy }

---

## Collaboration Diagram

The collaboration (communication) diagram shows the same interaction as the sequence diagram, with the same message numbers, as links between the collaborating objects.

![Collaboration Diagram](collaboration.drawio.png){ width="100%" loading=lazy }

---

## Deployment Diagram

The deployment diagram shows the production setup. The user's browser connects to Vercel (edge network and Node.js serverless functions), which calls the Gemini API and GroqCloud. Deploys go out from the developer workstation with the Vercel CLI.

![Deployment Diagram](deployment.drawio.png){ width="100%" loading=lazy }

---

## Gantt Chart — Project Timeline

The Gantt chart shows the project timeline from August to December 2026, reconstructed from the repository's commit history and the weekly journals.

<object data="Solar_Sage_Gantt_Chart.pdf" type="application/pdf" width="100%" height="560">
  <a href="Solar_Sage_Gantt_Chart.pdf">Open the Gantt chart (PDF)</a>
</object>

[Download the Gantt chart (PDF)](Solar_Sage_Gantt_Chart.pdf)
