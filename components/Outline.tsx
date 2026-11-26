"use client";

import type { Deck } from "../lib/deck";

export function Outline({
  deck,
  index,
  onSelect,
}: {
  deck: Deck;
  index: number;
  onSelect: (index: number) => void;
}) {
  let start = 0;
  return (
    <nav className="outline" aria-label="目录">
      {deck.sections.map((section) => {
        const base = start;
        start += section.slides.length;
        return (
          <div key={section.id}>
            <div className="sec">{section.title}</div>
            {section.slides.map((slide, i) => {
              const at = base + i;
              const current = at === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-current={current ? "true" : undefined}
                  onClick={() => onSelect(at)}
                >
                  {slide.title}
                </button>
              );
            })}
          </div>
        );
      })}
      <p className="hint">
        {process.env.NEXT_PUBLIC_SLIDE_VIEWER === "1" ? "方向键翻页" : "方向键翻页 · 右上角可编辑"}
      </p>
    </nav>
  );
}
