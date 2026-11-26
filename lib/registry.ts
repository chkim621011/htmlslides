import { parseDeck, type Deck } from "./deck";

const loaders = {
  demo: () => import("../themes/demo/deck"),
  obsidian: () => import("../themes/obsidian/deck"),
  editorial: () => import("../themes/editorial/deck"),
  kinetic: () => import("../themes/kinetic/deck"),
  blueprint: () => import("../themes/blueprint/deck"),
} as const;

export const themeIds = Object.keys(loaders);

export async function loadDeck(id: string): Promise<Deck> {
  const load = loaders[id as keyof typeof loaders];
  if (!load) throw new Error("Unknown theme: " + id);
  const mod = await load();
  return parseDeck(mod.deck);
}

export async function listThemes() {
  const decks = await Promise.all(themeIds.map((id) => loadDeck(id)));
  return decks.map((deck) => ({
    id: deck.id,
    title: deck.title,
    hosts: deck.hosts,
    system: deck.system,
  }));
}
