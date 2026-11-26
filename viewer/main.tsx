import { createRoot } from "react-dom/client";
import { Shell } from "../components/Shell";
import { parseDeck } from "../lib/deck";

declare global {
  interface Window {
    __DECK__?: unknown;
  }
}

const root = document.getElementById("root");
if (root && window.__DECK__) {
  createRoot(root).render(<Shell deck={parseDeck(window.__DECK__)} />);
}
