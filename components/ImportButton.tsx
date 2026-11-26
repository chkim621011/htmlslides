"use client";

import { useRef } from "react";
import type { Deck } from "../lib/deck";
import { deckFromFile } from "../lib/importDeck";

export function ImportButton({
  label,
  onDeck,
  onError,
}: {
  label: string;
  onDeck: (deck: Deck) => void;
  onError: (message: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <button type="button" className="ghost" onClick={() => input.current?.click()}>
        {label}
      </button>
      <input
        ref={input}
        className="file"
        type="file"
        accept=".md,.markdown,.json,text/markdown,application/json"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          void deckFromFile(file).then(onDeck, (error: unknown) => {
            onError(error instanceof Error ? error.message : "导入失败");
          });
        }}
      />
    </>
  );
}
