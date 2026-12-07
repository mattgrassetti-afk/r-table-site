import {
  isAuthenticated,
  jsonResponse,
  unauthorizedResponse,
} from "@/lib/studio-auth";
import { loadAllStudioData } from "@/lib/studio-storage";

export async function GET(request: Request) {
  if (!isAuthenticated(request)) return unauthorizedResponse();
  try {
    const data = await loadAllStudioData();
    return jsonResponse(data, 200);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Errore di caricamento archivio";
    return jsonResponse({ error: message }, 500);
  }
}
