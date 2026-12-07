import {
  isAuthenticated,
  jsonResponse,
  unauthorizedResponse,
} from "@/lib/studio-auth";
import { saveUploadedAsset } from "@/lib/studio-storage";

export async function POST(request: Request) {
  if (!isAuthenticated(request)) return unauthorizedResponse();
  try {
    const payload = await request.json();
    const result = await saveUploadedAsset({
      filename: String(payload?.filename || "asset.png"),
      dataUrl: String(payload?.dataUrl || ""),
      folder: payload?.folder === "downloads" ? "downloads" : "covers",
    });
    return jsonResponse(result, 200);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Errore caricamento file";
    return jsonResponse({ error: message }, 400);
  }
}
