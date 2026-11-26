import type { Deck, SystemId } from "./deck";

export const systemMeta: Record<SystemId, { label: string; tokens: Deck["tokens"] }> = {
  launch: {
    label: "发布",
    tokens: { ink: "#1c1b19", accent: "#d6f25c", bg: "#f6f3ec" },
  },
  obsidian: {
    label: "Obsidian Grid",
    tokens: { ink: "#fafafa", accent: "#22d3ee", bg: "#09090b" },
  },
  editorial: {
    label: "Editorial Paper",
    tokens: { ink: "#1c1917", accent: "#c84b31", bg: "#f4efe4" },
  },
  kinetic: {
    label: "Kinetic Pop",
    tokens: { ink: "#111111", accent: "#ffe14a", bg: "#fffdf5" },
  },
  blueprint: {
    label: "Blueprint Lab",
    tokens: { ink: "#0f1115", accent: "#16c653", bg: "#ffffff" },
  },
};
