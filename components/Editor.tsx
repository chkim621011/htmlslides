"use client";

import { useEffect, useState } from "react";
import { insertSlide, mapSlide, removeSlide, slideAt, systemIds, templateIds, type Deck, type Slide, type SystemId, type TemplateId } from "../lib/deck";
import { assetByteLimit, assetFileName, mediaKind, safeMediaSrc } from "../lib/media";
import { systemMeta } from "../lib/systems";
import { ImportButton } from "./ImportButton";

function download(deck: Deck) {
  const blob = new Blob([JSON.stringify(deck, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = deck.id + ".json";
  link.click();
  URL.revokeObjectURL(url);
}

function JsonBox({ value, onApply }: { value: unknown; onApply: (next: unknown) => void }) {
  const serial = JSON.stringify(value);
  const [text, setText] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState("");
  useEffect(() => {
    setText(JSON.stringify(value, null, 2));
    setError("");
  }, [serial, value]);
  return (
    <>
      <textarea
        value={text}
        rows={8}
        spellCheck={false}
        onChange={(event) => setText(event.target.value)}
        onBlur={() => {
          try {
            onApply(JSON.parse(text));
            setError("");
          } catch {
            setError("这栏 JSON 还读不了");
          }
        }}
      />
      {error ? <span className="problem">{error}</span> : null}
    </>
  );
}

function readFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("读不了这个文件"));
    reader.readAsDataURL(file);
  });
}

function MediaField({ name, value, onValue }: { name: string; value: string; onValue: (next: unknown) => void }) {
  const [note, setNote] = useState("");
  const src = safeMediaSrc(value);
  const embedded = value.startsWith("data:image/");

  async function onFile(file: File | undefined) {
    if (!file) return;
    const named = assetFileName(file.name);
    const video = file.type.startsWith("video/") || mediaKind(file.name) === "video";
    if (video || !file.type.startsWith("image/")) {
      setNote("这个文件放到 public/assets/，这里填 /assets/" + named);
      return;
    }
    if (file.size > assetByteLimit) {
      setNote("这张图太大，放到 public/assets/，这里填 /assets/" + named);
      return;
    }
    try {
      onValue(await readFile(file));
      setNote("");
    } catch (error) {
      setNote(error instanceof Error ? error.message : "读不了这个文件");
    }
  }

  return (
    <div className="media-field">
      <span className="media-name">{name}</span>
      <input
        value={embedded ? "" : value}
        placeholder={embedded ? "已嵌入这张图" : "/assets/cover.png 或 https://…"}
        onChange={(event) => {
          setNote("");
          onValue(event.target.value);
        }}
      />
      <div className="row">
        <label className="ghost">
          选择图片
          <input
            className="file"
            type="file"
            accept="image/*,video/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              void onFile(file);
            }}
          />
        </label>
        {value ? (
          <button
            type="button"
            className="ghost"
            onClick={() => {
              onValue("");
              setNote("");
            }}
          >
            清空
          </button>
        ) : null}
      </div>
      {src && mediaKind(src) === "image" ? <img className="asset-preview" src={src} alt="" /> : null}
      <p className="hint-line">小图点「选择图片」后写进稿里。大图和视频放到 public/assets/，这里填 /assets/文件名。</p>
      {note ? <span className="problem">{note}</span> : null}
    </div>
  );
}

function Field({ name, value, onValue }: { name: string; value: unknown; onValue: (next: unknown) => void }) {
  if (name === "src" && typeof value === "string") {
    return <MediaField name={name} value={value} onValue={onValue} />;
  }
  if (typeof value === "string") {
    return (
      <label>
        {name}
        <textarea value={value} rows={value.length > 90 ? 5 : 2} onChange={(event) => onValue(event.target.value)} />
      </label>
    );
  }
  if (typeof value === "number") {
    return (
      <label>
        {name}
        <input
          type="number"
          value={Number.isFinite(value) ? value : 0}
          onChange={(event) => onValue(event.target.value === "" ? 0 : Number(event.target.value))}
        />
      </label>
    );
  }
  if (typeof value === "boolean") {
    return (
      <label className="check">
        {name}
        <input type="checkbox" checked={value} onChange={(event) => onValue(event.target.checked)} />
      </label>
    );
  }
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return (
      <label>
        {name}
        <textarea
          value={value.join("\n")}
          rows={Math.min(8, Math.max(3, value.length + 1))}
          onChange={(event) => onValue(event.target.value === "" ? [] : event.target.value.split("\n"))}
        />
      </label>
    );
  }
  return (
    <label>
      {name}
      <JsonBox value={value} onApply={onValue} />
    </label>
  );
}

const blank = (): Slide => ({
  id: "new-" + Date.now().toString(36),
  title: "新的一页",
  template: "cover",
  props: { kicker: "NEW", headline: "新的一页", sub: "在右边改这行字。" },
});

export function Editor({
  deck,
  index,
  canReset,
  onChange,
  onReset,
}: {
  deck: Deck;
  index: number;
  canReset: boolean;
  onChange: (deck: Deck, index?: number) => string | void;
  onReset: () => void;
}) {
  const [error, setError] = useState("");
  const at = slideAt(deck, index);
  const slide = at ? deck.sections[at.section].slides[at.slide] : null;
  const section = at ? deck.sections[at.section] : null;

  function change(next: Deck, nextIndex?: number) {
    const message = onChange(next, nextIndex);
    setError(message ?? "");
  }

  function setProp(key: string, value: unknown) {
    change(mapSlide(deck, index, (current) => ({ ...current, props: { ...current.props, [key]: value } })));
  }

  return (
    <aside className="editor" aria-label="编辑">
      <label>
        标题
        <input value={deck.title} onChange={(event) => change({ ...deck, title: event.target.value })} />
      </label>
      <label>
        设计系统
        <select
          value={deck.system}
          onChange={(event) => {
            const system = event.target.value as SystemId;
            change({ ...deck, system, tokens: systemMeta[system].tokens });
          }}
        >
          {systemIds.map((id) => (
            <option key={id} value={id}>
              {systemMeta[id].label}
            </option>
          ))}
        </select>
      </label>
      <div className="token-row">
        {(["ink", "accent", "bg"] as const).map((key) => (
          <label key={key}>
            {key === "ink" ? "墨色" : key === "accent" ? "强调" : "背景"}
            <input
              value={deck.tokens[key]}
              onChange={(event) => change({ ...deck, tokens: { ...deck.tokens, [key]: event.target.value } })}
            />
          </label>
        ))}
      </div>
      <label>
        稿 id
        <input
          key={deck.id}
          defaultValue={deck.id}
          onBlur={(event) => {
            const id = event.target.value.trim();
            if (!id || id === deck.id) return;
            change({ ...deck, id });
          }}
        />
      </label>
      {section ? (
        <label>
          这一节
          <input
            value={section.title}
            onChange={(event) => {
              const title = event.target.value;
              change({
                ...deck,
                sections: deck.sections.map((item, i) => (i === at?.section ? { ...item, title } : item)),
              });
            }}
          />
        </label>
      ) : null}
      {slide ? (
        <>
          <label>
            页名
            <input
              value={slide.title}
              onChange={(event) => change(mapSlide(deck, index, (current) => ({ ...current, title: event.target.value })))}
            />
          </label>
          <label>
            模板
            <select
              value={slide.template}
              onChange={(event) => {
                const template = event.target.value as TemplateId;
                change(
                  mapSlide(deck, index, (current) => {
                    if (template !== "figure") return { ...current, template };
                    const props = current.props;
                    return {
                      ...current,
                      template,
                      props: {
                        kicker: typeof props.kicker === "string" ? props.kicker : "素材",
                        headline: typeof props.headline === "string" ? props.headline : current.title,
                        src: typeof props.src === "string" ? props.src : "",
                        caption: typeof props.caption === "string" ? props.caption : "",
                      },
                    };
                  }),
                );
              }}
            >
              {templateIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </label>
          {Object.entries(slide.props).map(([key, value]) => (
            <Field key={slide.id + ":" + key} name={key} value={value} onValue={(next) => setProp(key, next)} />
          ))}
          <details className="format">
            <summary>整页 JSON</summary>
            <JsonBox
              value={slide.props}
              onApply={(props) => {
                if (!props || typeof props !== "object" || Array.isArray(props)) {
                  setError("整页 JSON 需要是对象");
                  return;
                }
                change(mapSlide(deck, index, (current) => ({ ...current, props: props as Record<string, unknown> })));
              }}
            />
          </details>
        </>
      ) : (
        <p className="problem">还没有页面。</p>
      )}
      {error ? <p className="problem">{error}</p> : null}
      <div className="row">
        <button type="button" className="ghost" onClick={() => change(insertSlide(deck, index, blank()), slide ? index + 1 : 0)}>
          加一页
        </button>
        {slide ? (
          <button type="button" className="ghost" onClick={() => change(removeSlide(deck, index), index)}>
            删除这一页
          </button>
        ) : null}
      </div>
      <div className="row">
        <ImportButton
          label="导入"
          onDeck={(next) => change(next, 0)}
          onError={setError}
        />
        <button type="button" className="ghost" onClick={() => download(deck)}>
          下载 JSON
        </button>
        {canReset ? (
          <button
            type="button"
            className="ghost"
            onClick={() => {
              onReset();
              setError("");
            }}
          >
            还原内置稿
          </button>
        ) : null}
      </div>
      <details className="format">
        <summary>Markdown 怎么写</summary>
        <pre>{`---
id: note
title: 标题
system: editorial
---

# 章节

## 这一页
template: figure
headline: 标题
src: /assets/cover.png
caption: 说明

chips:
- 一点
- 两点

复杂内容可以再跟一个 json 代码块。`}</pre>
      </details>
    </aside>
  );
}
