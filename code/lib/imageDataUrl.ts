export function fileToDataUrl(
  file: File,
  opts?: { maxEdge?: number }
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") {
        reject(new Error("Failed to read file as data URL"));
        return;
      }
      const maxEdge = opts?.maxEdge;
      if (!maxEdge) {
        resolve(result);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || 1;
        const h = img.naturalHeight || 1;
        const scale = Math.min(1, maxEdge / Math.max(w, h));
        if (scale >= 1) {
          resolve(result);
          return;
        }
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(w * scale));
        canvas.height = Math.max(1, Math.round(h * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.onerror = () => reject(reader.error ?? new Error("FileReader error"));
    reader.readAsDataURL(file);
  });
}

/**
 * Shrink large photos in the browser before upload. Serverless hosts (e.g. Vercel)
 * reject request bodies over ~4.5 MB, and the server downsizes to 1280px anyway,
 * so re-encoding big files to <=1600px JPEG loses nothing for analysis.
 * Small files are passed through untouched (keeps their EXIF/GPS metadata).
 * Falls back to the original file if the browser can't decode it (e.g. HEIC).
 */
export async function downscaleForUpload(
  file: File,
  opts: { maxEdge?: number; quality?: number; minBytes?: number } = {}
): Promise<File> {
  const { maxEdge = 1600, quality = 0.85, minBytes = 1.5 * 1024 * 1024 } = opts;
  if (file.size <= minBytes || typeof createImageBitmap !== "function") return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality));
    if (!blob || blob.size >= file.size) return file;
    // Keep the original name: results are matched back to uploads by file name.
    return new File([blob], file.name, { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    return file;
  }
}
