import {
  isAuthenticated,
  jsonResponse,
  unauthorizedResponse,
} from "@/lib/studio-auth";
import {
  saveChapterData,
  saveChaptersBatch,
  type StudioChapterFile,
} from "@/lib/studio-storage";

export async function POST(request: Request) {
  if (!isAuthenticated(request)) return unauthorizedResponse();
  try {
    const body = await request.json();

    if (Array.isArray(body?.updates)) {
      const result = await saveChaptersBatch({
        updates: body.updates,
        commitLabel:
          typeof body?.commitLabel === "string" ? body.commitLabel : undefined,
      });
      return jsonResponse(result, 200);
    }

    const chapter = String(body?.chapter || "") as StudioChapterFile;
    const result = await saveChapterData({
      chapter,
      data: body?.data,
      commitLabel:
        typeof body?.commitLabel === "string" ? body.commitLabel : undefined,
    });
    return jsonResponse(result, 200);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Errore salvataggio capitolo";
    return jsonResponse({ error: message }, 400);
  }
}
