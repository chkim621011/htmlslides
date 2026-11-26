import { parseDeck, type Deck } from "./deck";

const KEY = "htmlslide:decks";

export function readLibrary(): Record<string, Deck> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) return {};
    const out: Record<string, Deck> = {};
    for (const [id, value] of Object.entries(data)) {
      try {
        out[id] = parseDeck(value);
      } catch {
        // Skip a save that no longer matches the deck schema.
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function writeDeck(deck: Deck) {
  const all = readLibrary();
  all[deck.id] = deck;
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function clearDeck(id: string) {
  const all = readLibrary();
  delete all[id];
  window.localStorage.setItem(KEY, JSON.stringify(all));
}
