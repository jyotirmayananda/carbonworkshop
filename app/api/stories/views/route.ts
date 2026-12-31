import { connection } from "next/server";
import { listStoryViews, recordStoryView } from "@/lib/db";
import { isStoryId } from "@/lib/stories";

export async function GET() {
  try {
    // SQLite reads finish during prerendering, so wait for a real request.
    await connection();
    return Response.json({ ok: true, views: await listStoryViews() });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to load watch counts." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { id?: unknown };
    if (typeof payload.id !== "string" || !isStoryId(payload.id)) {
      return Response.json({ ok: false, error: "Unknown story." }, { status: 400 });
    }
    const views = await recordStoryView(payload.id);
    return Response.json({ ok: true, id: payload.id, views });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to save the watch." },
      { status: 500 },
    );
  }
}
