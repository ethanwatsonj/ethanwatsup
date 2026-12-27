import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { applyEdits, type TokenEdit } from "@/lib/design-tokens";

const isEdit = (edit: unknown): edit is TokenEdit =>
  typeof edit === "object" &&
  edit !== null &&
  ["name", "from", "to"].every(
    (key) => typeof (edit as Record<string, unknown>)[key] === "string",
  );

/**
 * Writes token values into app/globals.css. Only for the dev server, opened as
 * localhost on the same computer: the published site always answers 404, and
 * other websites and devices are turned away.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, { status: 404 });
  }

  const host = request.headers.get("host") ?? "";
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  if (!isLocal || request.headers.get("origin") !== `http://${host}`) {
    return new Response(null, { status: 403 });
  }

  const edits: unknown = await request.json().catch(() => null);
  if (!Array.isArray(edits) || !edits.length || !edits.every(isEdit)) {
    return Response.json({ refused: [] }, { status: 400 });
  }

  const file = join(process.cwd(), "app", "globals.css");
  const result = applyEdits(await readFile(file, "utf8"), edits);
  if (result.css === undefined) {
    return Response.json({ refused: result.refused }, { status: 409 });
  }
  await writeFile(file, result.css);
  return Response.json({ saved: edits.length });
}
