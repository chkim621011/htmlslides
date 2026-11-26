import type { Deck } from "./deck";

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (char) => {
    if (char === "&") return "&amp;";
    if (char === "<") return "&lt;";
    if (char === ">") return "&gt;";
    return "&quot;";
  });
}

export function renderDeckHtml(deck: Deck, css: string, viewer: string) {
  const data = JSON.stringify(deck).replace(/</g, "\\u003c");
  const style = css.replace(/<\/style/gi, "<\\/style");
  const script = viewer.replace(/<\/script/gi, "<\\/script");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(deck.title)}</title>
<style>${style}</style>
</head>
<body>
<div id="root"></div>
<script>window.__DECK__=${data}</script>
<script>${script}</script>
</body>
</html>
`;
}
