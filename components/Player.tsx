"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Deck } from "../lib/deck";
import { readLibrary } from "../lib/storage";
import { Shell } from "./Shell";

export function Player() {
  const id = useSearchParams().get("id") ?? "";
  const [deck, setDeck] = useState<Deck | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (deck) document.title = deck.title;
  }, [deck]);

  useEffect(() => {
    const saved = id ? readLibrary()[id] : undefined;
    if (saved) {
      setDeck(saved);
      setMissing(false);
    } else {
      setDeck(null);
      setMissing(true);
    }
  }, [id]);

  if (missing) {
    return (
      <main className="home">
        <p className="home-kicker">没有找到</p>
        <h1>这套稿不在这台浏览器里</h1>
        <p className="home-back">
          <a href="/">回目录</a>
        </p>
      </main>
    );
  }
  if (!deck) return <main className="home"><p>正在打开</p></main>;
  return <Shell deck={deck} canReset={false} />;
}
