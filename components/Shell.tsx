"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { flattenSlides, parseDeck, type Deck } from "../lib/deck";
import { exportHtml } from "../lib/exportHtml";
import { clearDeck, readLibrary, writeDeck } from "../lib/storage";
import { Editor } from "./Editor";
import { Outline } from "./Outline";
import { ProgressBar } from "./ProgressBar";
import { Stage } from "./Stage";

const present = process.env.NEXT_PUBLIC_SLIDE_VIEWER === "1";

export function Shell({ deck: source, canReset = true }: { deck: Deck; canReset?: boolean }) {
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const [deck, setDeck] = useState(source);
  const [index, setIndex] = useState(0);
  const [editing, setEditing] = useState(false);
  const [exportError, setExportError] = useState("");
  const [exporting, setExporting] = useState(false);
  const slides = flattenSlides(deck);
  const count = slides.length;
  const safeIndex = count === 0 ? 0 : Math.min(index, count - 1);
  const slide = slides[safeIndex];

  useEffect(() => {
    if (present) return;
    const current = sourceRef.current;
    const saved = readLibrary()[current.id];
    setDeck(saved ?? current);
    setIndex(0);
    setEditing(false);
  }, [source.id]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (count === 0) return;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((value) => Math.min(value + 1, count - 1));
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((value) => Math.max(value - 1, 0));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count]);

  useEffect(() => {
    document.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  }, [safeIndex]);

  function commit(next: Deck, nextIndex?: number) {
    let parsed: Deck;
    try {
      parsed = parseDeck(next);
    } catch (error) {
      return error instanceof Error ? error.message : "这份稿不完整";
    }
    try {
      if (parsed.id !== deck.id) clearDeck(deck.id);
      writeDeck(parsed);
    } catch {
      return "浏览器没能存下这份稿";
    }
    if (parsed.id !== deck.id) {
      window.location.assign("/play?id=" + encodeURIComponent(parsed.id));
      return;
    }
    setDeck(parsed);
    if (typeof nextIndex === "number") {
      const total = flattenSlides(parsed).length;
      setIndex(total === 0 ? 0 : Math.min(Math.max(0, nextIndex), total - 1));
    }
  }

  function reset() {
    clearDeck(source.id);
    setDeck(source);
    setIndex(0);
  }

  async function downloadHtml() {
    setExporting(true);
    setExportError("");
    try {
      await exportHtml(deck);
    } catch (error) {
      setExportError(error instanceof Error ? error.message : "导出失败");
    } finally {
      setExporting(false);
    }
  }

  const style = {
    "--accent": deck.tokens.accent,
    "--ink": deck.tokens.ink,
    "--bg": deck.tokens.bg,
  } as CSSProperties;

  return (
    <div className="shell" style={style} data-system={deck.system}>
      <header className="top">
        <ProgressBar index={slide ? safeIndex : 0} count={count} />
        <div className="meta">
          <span className="meta-title">
            {present ? null : (
              <a className="ghost" href="/">
                全部
              </a>
            )}
            <span>{deck.title}</span>
          </span>
          <span className="meta-actions">
            {exportError ? <span className="problem">{exportError}</span> : null}
            {present ? null : (
              <button
                type="button"
                className="ghost"
                title="下载 index.html。把这个文件部署到 Vercel，就是这个站点。"
                onClick={() => void downloadHtml()}
                disabled={exporting}
              >
                {exporting ? "正在导出" : "导出 HTML"}
              </button>
            )}
            {present ? null : (
              <button type="button" className="ghost" onClick={() => setEditing((value) => !value)}>
                {editing ? "完成" : "编辑"}
              </button>
            )}
            <span className="count">{count === 0 ? "0 / 0" : safeIndex + 1 + " / " + count}</span>
          </span>
        </div>
      </header>
      <div className="columns">
        <Outline deck={deck} index={safeIndex} onSelect={setIndex} />
        <main className={editing ? "stage with-editor" : "stage"}>
          {slide ? <Stage slide={slide} system={deck.system} /> : <p className="missing">这套稿还没有页。</p>}
          {!present && editing ? (
            <Editor deck={deck} index={safeIndex} canReset={canReset} onChange={commit} onReset={reset} />
          ) : null}
        </main>
      </div>
    </div>
  );
}
