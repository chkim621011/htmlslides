import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseDeck, type Deck } from "../lib/deck";
import { renderDeckHtml } from "../lib/renderHtml";
import { deck as blueprint } from "../themes/blueprint/deck";
import { deck as demo } from "../themes/demo/deck";
import { deck as editorial } from "../themes/editorial/deck";
import { deck as kinetic } from "../themes/kinetic/deck";
import { deck as obsidian } from "../themes/obsidian/deck";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (char) => {
    if (char === "&") return "&amp;";
    if (char === "<") return "&lt;";
    if (char === ">") return "&gt;";
    return "&quot;";
  });
}

function catalog(decks: Deck[]) {
  const items = decks
    .map(
      (deck) =>
        `<li><a href="./${escapeHtml(deck.id)}/"><b>${escapeHtml(deck.title)}</b><span>${escapeHtml(deck.system)}</span></a></li>`,
    )
    .join("\n");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>幻灯片</title>
<style>
  body { margin: 0; background: #141311; color: #f6f3ec; font: 16px/1.5 ui-sans-serif, system-ui, sans-serif; }
  main { max-width: 40rem; margin: 0 auto; padding: 64px 24px; }
  p { letter-spacing: 0.14em; text-transform: uppercase; font-size: 12px; color: #d6f25c; }
  h1 { font: 650 40px/1.1 "Songti SC", Palatino, serif; margin: 8px 0 28px; }
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
  a { display: flex; justify-content: space-between; gap: 16px; padding: 16px 18px; color: inherit; text-decoration: none; border: 1px solid rgba(246, 243, 236, 0.16); }
  span { color: rgba(246, 243, 236, 0.62); }
</style>
</head>
<body>
<main>
<p>已发布</p>
<h1>选一套打开</h1>
<ul>
${items}
</ul>
</main>
</body>
</html>
`;
}

const decks = [demo, obsidian, editorial, kinetic, blueprint].map((deck) => parseDeck(deck));
const [globals, systems, viewer] = await Promise.all([
  readFile(path.join(root, "app/globals.css"), "utf8"),
  readFile(path.join(root, "app/systems.css"), "utf8"),
  readFile(path.join(root, "public/viewer.js"), "utf8"),
]);
const css = `${globals}\n${systems}`;

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await writeFile(path.join(dist, "index.html"), catalog(decks));
await Promise.all(
  decks.map(async (deck) => {
    const dir = path.join(dist, deck.id);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), renderDeckHtml(deck, css, viewer));
  }),
);
await cp(path.join(root, "public/assets"), path.join(dist, "assets"), { recursive: true });
console.log(decks.map((deck) => deck.id).join("\n"));
