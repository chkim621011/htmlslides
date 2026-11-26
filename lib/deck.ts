import { z } from "zod";

export const systemIds = ["launch", "obsidian", "editorial", "kinetic", "blueprint"] as const;
export type SystemId = (typeof systemIds)[number];

export const templateIds = [
  "title",
  "bullets",
  "split",
  "chart",
  "quote",
  "steps",
  "remotion",
  "cover",
  "nodes",
  "compare",
  "metrics",
  "points",
  "tabs",
  "columns",
  "story",
  "flips",
  "quiz",
  "workbench",
  "chapter",
  "docs",
  "figure",
] as const;

export type TemplateId = (typeof templateIds)[number];

const slideSchema = z.object({
  id: z.string(),
  title: z.string(),
  template: z.enum(templateIds),
  props: z.record(z.string(), z.unknown()),
});

export const deckSchema = z.object({
  id: z.string(),
  title: z.string(),
  system: z.enum(systemIds).default("launch"),
  hosts: z.array(z.string()),
  tokens: z.object({
    ink: z.string(),
    accent: z.string(),
    bg: z.string(),
  }),
  sections: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      slides: z.array(slideSchema),
    }),
  ),
});

export type Deck = z.infer<typeof deckSchema>;
export type Slide = z.infer<typeof slideSchema>;

export function parseDeck(input: unknown): Deck {
  const result = deckSchema.safeParse(input);
  if (!result.success) {
    throw new Error(result.error.issues[0]?.message ?? "Invalid deck");
  }
  return result.data;
}

export function flattenSlides(deck: Deck): Slide[] {
  return deck.sections.flatMap((section) => section.slides);
}

export function slideAt(deck: Deck, index: number) {
  let cursor = 0;
  for (let section = 0; section < deck.sections.length; section += 1) {
    const count = deck.sections[section].slides.length;
    if (index < cursor + count) return { section, slide: index - cursor };
    cursor += count;
  }
  return null;
}

export function mapSlide(deck: Deck, index: number, update: (slide: Slide) => Slide): Deck {
  const at = slideAt(deck, index);
  if (!at) return deck;
  return {
    ...deck,
    sections: deck.sections.map((section, i) => {
      if (i !== at.section) return section;
      return {
        ...section,
        slides: section.slides.map((slide, j) => (j === at.slide ? update(slide) : slide)),
      };
    }),
  };
}

export function removeSlide(deck: Deck, index: number): Deck {
  const at = slideAt(deck, index);
  if (!at) return deck;
  return {
    ...deck,
    sections: deck.sections
      .map((section, i) => {
        if (i !== at.section) return section;
        return { ...section, slides: section.slides.filter((_, j) => j !== at.slide) };
      })
      .filter((section) => section.slides.length > 0),
  };
}

export function insertSlide(deck: Deck, index: number, slide: Slide): Deck {
  const at = slideAt(deck, index);
  if (!at) {
    const first = deck.sections[0] ?? { id: "main", title: "正文", slides: [] };
    const sections = deck.sections.length === 0 ? [first] : deck.sections;
    return {
      ...deck,
      sections: sections.map((section, i) => (i === 0 ? { ...section, slides: [...section.slides, slide] } : section)),
    };
  }
  return {
    ...deck,
    sections: deck.sections.map((section, i) => {
      if (i !== at.section) return section;
      const slides = [...section.slides];
      slides.splice(at.slide + 1, 0, slide);
      return { ...section, slides };
    }),
  };
}
