import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseDeck } from "../../../lib/deck";
import { renderDeckHtml } from "../../../lib/renderHtml";

export async function POST(request: Request) {
  let deck;
  try {
    deck = parseDeck(await request.json());
  } catch (error) {
    const message = error instanceof Error ? error.message : "这份稿不完整";
    return new Response(message, { status: 400 });
  }

  try {
    const root = process.cwd();
    const [globals, systems, viewer] = await Promise.all([
      readFile(path.join(root, "app/globals.css"), "utf8"),
      readFile(path.join(root, "app/systems.css"), "utf8"),
      readFile(path.join(root, "public/viewer.js"), "utf8"),
    ]);
    const html = renderDeckHtml(deck, `${globals}\n${systems}`, viewer);
    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "content-disposition": 'attachment; filename="index.html"',
      },
    });
  } catch {
    return new Response("播放器还没打包好，先运行 node scripts/build-viewer.mjs", { status: 500 });
  }
}
