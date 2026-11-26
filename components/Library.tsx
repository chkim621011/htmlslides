"use client";

import { useEffect, useState, type DragEvent } from "react";
import { systemIds, type Deck, type SystemId } from "../lib/deck";
import { deckFromFile } from "../lib/importDeck";
import { readLibrary, writeDeck } from "../lib/storage";
import { systemMeta } from "../lib/systems";
import { ImportButton } from "./ImportButton";

function label(system: string) {
  return (systemIds as readonly string[]).includes(system) ? systemMeta[system as SystemId].label : system;
}

export function Library({
  themes,
}: {
  themes: { id: string; title: string; hosts: string[]; system: string }[];
}) {
  const [local, setLocal] = useState<Deck[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setLocal(Object.values(readLibrary()));
  }, []);

  const known = new Set(themes.map((theme) => theme.id));
  const edited = new Set(local.map((deck) => deck.id));
  const extras = local.filter((deck) => !known.has(deck.id));

  function openDeck(next: Deck) {
    try {
      writeDeck(next);
    } catch {
      setError("浏览器没能存下这份稿");
      return;
    }
    const href = known.has(next.id) ? "/t/" + next.id : "/play?id=" + encodeURIComponent(next.id);
    window.location.assign(href);
  }

  function take(file: File) {
    void deckFromFile(file).then(openDeck, (reason: unknown) => {
      setError(reason instanceof Error ? reason.message : "导入失败");
    });
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) take(file);
  }

  return (
    <main className="home">
      <p className="home-kicker">主题稿</p>
      <h1>选一套打开</h1>
      <ul>
        {themes.map((theme) => (
          <li key={theme.id}>
            <a href={"/t/" + theme.id}>
              <b>{theme.title}</b>
              <span>
                {label(theme.system)}
                {theme.hosts[0] ? " · " + theme.hosts[0] : ""}
                {edited.has(theme.id) ? " · 已改" : ""}
              </span>
            </a>
          </li>
        ))}
      </ul>
      {extras.length ? (
        <>
          <p className="home-kicker">本机导入</p>
          <ul>
            {extras.map((deck) => (
              <li key={deck.id}>
                <a href={"/play?id=" + encodeURIComponent(deck.id)}>
                  <b>{deck.title}</b>
                  <span>{label(deck.system)}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <div className="drop" onDragOver={(event) => event.preventDefault()} onDrop={onDrop}>
        <p>把 Markdown 或 JSON 拖到这里，导入后可以继续改。</p>
        <ImportButton label="选择文件" onDeck={openDeck} onError={setError} />
        {error ? <p className="problem">{error}</p> : null}
      </div>
    </main>
  );
}
