"use client";

import type { ComponentType } from "react";
import type { TemplateId } from "../lib/deck";
import { Chapter, Columns, Compare, Cover, Docs, Flips, Metrics, Nodes, Points, Quiz, Story, Tabs, Workbench } from "./cases";
import { mediaKind, safeMediaSrc } from "../lib/media";
import { Empty, str, strList } from "./fields";
import { RemotionSlide } from "./RemotionSlide";
import { Steps } from "./Steps";

function Title(props: Record<string, unknown>) {
  const headline = str(props.headline);
  if (!headline) return <Empty label="title" />;
  return (
    <article className="slide center">
      <p className="kicker">{str(props.kicker)}</p>
      <h2>{headline}</h2>
      {str(props.sub) ? <p className="sub">{str(props.sub)}</p> : null}
    </article>
  );
}

function Bullets(props: Record<string, unknown>) {
  const items = strList(props.items);
  const headline = str(props.headline);
  if (!headline || items.length === 0) return <Empty label="bullets" />;
  return (
    <article className="slide">
      <p className="kicker">{str(props.kicker)}</p>
      <h2>{headline}</h2>
      <ul className="items">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function Split(props: Record<string, unknown>) {
  const headline = str(props.headline);
  const aside = strList(props.aside);
  if (!headline) return <Empty label="split" />;
  return (
    <article className="slide split">
      <div>
        <p className="kicker">{str(props.kicker)}</p>
        <h2>{headline}</h2>
        {str(props.body) ? <p className="sub">{str(props.body)}</p> : null}
      </div>
      <ol className="aside">
        {aside.map((item, i) => (
          <li key={item}>
            <span>0{i + 1}</span>
            {item}
          </li>
        ))}
      </ol>
    </article>
  );
}

function seriesOf(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const rec = item as Record<string, unknown>;
    if (typeof rec.label !== "string" || typeof rec.value !== "number") return [];
    return [{ label: rec.label, value: rec.value }];
  });
}

function Chart(props: Record<string, unknown>) {
  const series = seriesOf(props.series);
  const headline = str(props.headline);
  if (!headline || series.length === 0) return <Empty label="chart" />;
  const max = Math.max(...series.map((item) => item.value), 1);
  return (
    <article className="slide">
      <p className="kicker">{str(props.kicker)}</p>
      <h2>{headline}</h2>
      <div className="bars">
        {series.map((item) => (
          <div className="col" key={item.label}>
            <i style={{ height: (item.value / max) * 100 + "%" }} />
            <b>{item.value}</b>
            <em>{item.label}</em>
          </div>
        ))}
      </div>
    </article>
  );
}

function Figure(props: Record<string, unknown>) {
  const headline = str(props.headline);
  const caption = str(props.caption);
  const src = safeMediaSrc(str(props.src));
  const kind = mediaKind(src);
  return (
    <article className="slide figure">
      {str(props.kicker) ? <p className="kicker">{str(props.kicker)}</p> : null}
      {headline ? <h2>{headline}</h2> : null}
      {src ? (
        kind === "video" ? (
          <video className="asset" src={src} controls playsInline preload="metadata" />
        ) : (
          <img className="asset" src={src} alt={caption || headline || ""} />
        )
      ) : (
        <p className="asset-empty">这里还没有素材。小图直接选文件；大图和视频填 /assets/文件名。</p>
      )}
      {caption ? <p className="caption">{caption}</p> : null}
    </article>
  );
}

function Quote(props: Record<string, unknown>) {
  const text = str(props.text);
  if (!text) return <Empty label="quote" />;
  return (
    <article className="slide center">
      <blockquote>{text}</blockquote>
      {str(props.by) ? <p className="by">{str(props.by)}</p> : null}
    </article>
  );
}

export const templates: Record<TemplateId, ComponentType<Record<string, unknown>>> = {
  title: Title,
  bullets: Bullets,
  split: Split,
  chart: Chart,
  quote: Quote,
  steps: Steps,
  remotion: RemotionSlide,
  cover: Cover,
  nodes: Nodes,
  compare: Compare,
  metrics: Metrics,
  points: Points,
  tabs: Tabs,
  columns: Columns,
  story: Story,
  flips: Flips,
  quiz: Quiz,
  workbench: Workbench,
  chapter: Chapter,
  docs: Docs,
  figure: Figure,
};
