"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { Empty, recs, str, strList } from "./fields";

function usePick(count: number, initial = 0) {
  const [index, setIndex] = useState(initial);
  const at = count === 0 ? 0 : Math.min(index, count - 1);
  return [at, setIndex] as const;
}

function openAt(items: Record<string, unknown>[]) {
  const index = items.findIndex((item) => item.open === true);
  return index >= 0 ? index : 0;
}

function Headline({ text, mark }: { text: string; mark: string }) {
  if (!mark || !text.includes(mark)) return <>{text}</>;
  const [before, after] = text.split(mark);
  return (
    <>
      {before}
      <em className="mark">{mark}</em>
      {after}
    </>
  );
}

function useReadout() {
  const [text, setText] = useState("x:0468 y:0380 · fps:120");
  function onMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.round(((event.clientX - rect.left) / Math.max(rect.width, 1)) * 1920);
    const y = Math.round(((event.clientY - rect.top) / Math.max(rect.height, 1)) * 1080);
    setText("x:" + String(x).padStart(4, "0") + " y:" + String(y).padStart(4, "0") + " · fps:120");
  }
  return { text, onMouseMove };
}

export function Cover(props: Record<string, unknown>) {
  const headline = str(props.headline);
  const chips = strList(props.chips).length ? strList(props.chips) : strList(props.items);
  const toc = recs(props.toc);
  const hook = str(props.hook);
  if (!headline) return <Empty label="cover" />;
  return (
    <article className="canvas cover">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <div className={toc.length || hook ? "cover-grid" : "cover-solo"}>
        <div>
          <h2>
            <Headline text={headline} mark={str(props.mark)} />
          </h2>
          {str(props.sub) ? <p className="lead">{str(props.sub)}</p> : null}
          {chips.length ? (
            <ul className="chips">
              {chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          ) : null}
        </div>
        {toc.length ? (
          <ol className="toc">
            {toc.map((item) => (
              <li key={str(item.title)}>
                <span>{str(item.num)}</span>
                <b>{str(item.title)}</b>
              </li>
            ))}
          </ol>
        ) : null}
        {hook ? (
          <aside className="hook">
            {str(props.badge) ? <em className="badge">{str(props.badge)}</em> : null}
            <b>
              <Headline text={hook} mark={str(props.mark)} />
            </b>
            {str(props.hookNote) ? <span>{str(props.hookNote)}</span> : null}
          </aside>
        ) : null}
      </div>
    </article>
  );
}

export function Nodes(props: Record<string, unknown>) {
  const nodes = recs(props.nodes);
  const [at, pick] = usePick(nodes.length);
  const node = nodes[at];
  if (!node) return <Empty label="nodes" />;
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      {str(props.sub) ? <p className="lead">{str(props.sub)}</p> : null}
      <div className="split2">
        <div className="stack">
          {nodes.map((item, index) => (
            <button key={str(item.title)} type="button" className={index === at ? "card on" : "card"} onClick={() => pick(index)}>
              <span className="idx">{str(item.index) || String(index + 1).padStart(2, "0")}</span>
              <strong>{str(item.title)}</strong>
              <p>{str(item.desc)}</p>
            </button>
          ))}
        </div>
        <aside className="card inspector">
          <em className="badge">{str(node.badge)}</em>
          <h3>{str(node.title)}</h3>
          <p>{str(node.detail)}</p>
          <pre>{str(node.code)}</pre>
        </aside>
      </div>
    </article>
  );
}

export function Compare(props: Record<string, unknown>) {
  const modes = recs(props.modes);
  const [at, pick] = usePick(modes.length);
  const mode = modes[at];
  if (!mode) return <Empty label="compare" />;
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      {modes.length > 1 ? (
        <div className="modes">
          {modes.map((item, index) => (
            <button key={str(item.label)} type="button" className={index === at ? "on" : ""} onClick={() => pick(index)}>
              {str(item.label)}
            </button>
          ))}
        </div>
      ) : null}
      <div className="split2">
        <section className="card">
          <em className="badge old">{str(props.leftTag)}</em>
          <h3>{str(mode.leftTitle)}</h3>
          <ul>
            {strList(mode.leftItems).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="card on">
          <em className="badge new">{str(props.rightTag)}</em>
          <h3>{str(mode.rightTitle)}</h3>
          <ul>
            {strList(mode.rightItems).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

export function Metrics(props: Record<string, unknown>) {
  const kpis = recs(props.kpis);
  const bars = recs(props.bars);
  if (kpis.length === 0 && bars.length === 0) return <Empty label="metrics" />;
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      {str(props.sub) ? <p className="lead">{str(props.sub)}</p> : null}
      {kpis.length ? (
        <div className="kpis">
          {kpis.map((item) => (
            <div className="card kpi" key={str(item.label)}>
              <strong>
                {str(item.value)}
                <small>{str(item.unit)}</small>
              </strong>
              <span>{str(item.label)}</span>
            </div>
          ))}
        </div>
      ) : null}
      {bars.length ? (
        <div className="card bars-h">
          {bars.map((item) => {
            const value = typeof item.value === "number" ? item.value : 0;
            return (
              <div className="bar-line" key={str(item.label)}>
                <span>{str(item.label)}</span>
                <i className="bar-track">
                  <b className="bar-fill" style={{ width: Math.max(0, Math.min(100, value)) + "%" }} />
                </i>
                <em>{value}%</em>
              </div>
            );
          })}
        </div>
      ) : null}
    </article>
  );
}

export function Points(props: Record<string, unknown>) {
  const items = recs(props.items);
  const code = str(props.code);
  const aside = str(props.aside);
  if (!str(props.headline) || items.length === 0) return <Empty label="points" />;
  const list = (
    <div className="stack">
      {items.map((item) => (
        <div className="card point" key={str(item.title)}>
          <span className="idx">{str(item.num)}</span>
          <strong>{str(item.title)}</strong>
          <p>{str(item.body)}</p>
        </div>
      ))}
    </div>
  );
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      {code || aside ? (
        <div className="split2">
          {list}
          <div className="stack">
            {code ? <pre className="terminal">{code}</pre> : null}
            {aside ? (
              <aside className="card aside-note">
                <em className="badge">{str(props.asideKicker) || "NOTE"}</em>
                <strong>{aside}</strong>
                <p>{str(props.asideNote)}</p>
              </aside>
            ) : null}
          </div>
        </div>
      ) : (
        list
      )}
    </article>
  );
}

export function Tabs(props: Record<string, unknown>) {
  const tabs = recs(props.tabs);
  const checks = strList(props.checks);
  const [at, pick] = usePick(tabs.length, openAt(tabs));
  const tab = tabs[at];
  if (!tab) return <Empty label="tabs" />;
  const kind = str(tab.quote) ? "lens" : str(tab.spec) ? "formula" : str(tab.prompt) ? "level" : "plain";
  const done = typeof tab.done === "number" ? tab.done : 0;
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      <div className="tabs">
        {tabs.map((item, index) => (
          <button key={str(item.label)} type="button" className={index === at ? "on" : ""} onClick={() => pick(index)}>
            {str(item.label)}
          </button>
        ))}
      </div>
      {kind === "lens" ? (
        <div className="split2 lens">
          <div className="quote-block">
            <p>{str(tab.quote)}</p>
            <cite>{str(tab.cite)}</cite>
          </div>
          <div className="card">
            <h3>{str(tab.title)}</h3>
            <p>{str(tab.body)}</p>
            <small>{str(tab.foot)}</small>
          </div>
        </div>
      ) : null}
      {kind === "formula" ? (
        <div className="split2 formula">
          <div className="card">
            <b className="big">{str(tab.num)}</b>
            <h3>{str(tab.title)}</h3>
            <p>{str(tab.body)}</p>
          </div>
          <div className="card">
            <em className="badge">{str(tab.badge)}</em>
            <h3>动效参数</h3>
            <p>{str(tab.spec)}</p>
            <strong className="tip">{str(tab.tip)}</strong>
          </div>
        </div>
      ) : null}
      {kind === "level" ? (
        <div className="split2">
          <pre className="terminal">{str(tab.prompt)}</pre>
          <div className="card">
            <em className="badge">OUTPUT STABILITY</em>
            <b className="score">{str(tab.score)}</b>
            <ul className="checks">
              {checks.map((item, index) => (
                <li key={item} className={index < done ? "on" : ""}>
                  {item}
                </li>
              ))}
            </ul>
            <p>{str(tab.note)}</p>
          </div>
        </div>
      ) : null}
      {kind === "plain" ? (
        <div className="card">
          <h3>{str(tab.title)}</h3>
          <p>{str(tab.body)}</p>
        </div>
      ) : null}
    </article>
  );
}

export function Columns(props: Record<string, unknown>) {
  const columns = recs(props.columns);
  const [at, pick] = usePick(columns.length, openAt(columns));
  if (columns.length === 0) return <Empty label="columns" />;
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      {str(props.sub) ? <p className="lead">{str(props.sub)}</p> : null}
      <div className="matrix">
        {columns.map((column, index) => (
          <button key={str(column.title)} type="button" className={index === at ? "card on" : "card"} onClick={() => pick(index)}>
            <em>{str(column.kicker)}</em>
            <strong>{str(column.title)}</strong>
            <p>{str(column.body)}</p>
            <b className="metric">
              {str(column.metric)}
              <small>{str(column.metricLabel)}</small>
            </b>
          </button>
        ))}
      </div>
    </article>
  );
}

export function Story(props: Record<string, unknown>) {
  const points = recs(props.points);
  const [at, pick] = usePick(points.length, openAt(points));
  const point = points[at];
  if (!point) return <Empty label="story" />;
  const max = Math.max(...points.map((item) => (typeof item.value === "number" ? item.value : 0)), 1);
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      <div className="split2">
        <div className="card plot">
          {points.map((item, index) => {
            const value = typeof item.value === "number" ? item.value : 0;
            return (
              <button key={str(item.label)} type="button" className={index === at ? "plot-col on" : "plot-col"} onClick={() => pick(index)}>
                <b>{value}</b>
                <span className="shaft">
                  <i style={{ height: (value / max) * 100 + "%" }} />
                </span>
                <span>{str(item.label)}</span>
              </button>
            );
          })}
        </div>
        <aside className="card note">
          <em className="badge">{str(point.tag)}</em>
          <h3>{str(point.title)}</h3>
          <p>{str(point.body)}</p>
          <small>{str(props.source)}</small>
        </aside>
      </div>
    </article>
  );
}

export function Flips(props: Record<string, unknown>) {
  const cards = recs(props.cards);
  const [open, setOpen] = useState<Record<number, boolean>>({});
  if (cards.length === 0) return <Empty label="flips" />;
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      <div className="flips">
        {cards.map((card, index) => {
          const flipped = Boolean(open[index]);
          return (
            <button
              key={str(card.title)}
              type="button"
              className={flipped ? "card flip on" : "card flip"}
              onClick={() => setOpen({ ...open, [index]: !flipped })}
            >
              <em className="badge">{flipped ? str(card.backTag) : str(card.tag)}</em>
              <strong>{flipped ? str(card.backTitle) : str(card.title)}</strong>
              <p>{flipped ? str(card.backBody) : str(card.body)}</p>
              <small>{flipped ? "点击翻回" : "点击翻面"}</small>
            </button>
          );
        })}
      </div>
    </article>
  );
}

export function Quiz(props: Record<string, unknown>) {
  const options = recs(props.options);
  const [picked, setPicked] = useState<number | null>(null);
  if (options.length === 0) return <Empty label="quiz" />;
  const choice = picked === null ? null : options[picked];
  const correct = choice?.correct === true;
  const letter = picked === null ? "" : "ABCDE"[picked] ?? "";
  return (
    <article className="canvas">
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <h2>{str(props.headline)}</h2>
      <div className="split2 quiz">
        <div className="stack">
          {options.map((option, index) => {
            const mark = picked === index ? (option.correct === true ? " good" : " bad") : "";
            return (
              <button key={str(option.text)} type="button" className={"quiz-opt" + mark} onClick={() => setPicked(index)}>
                {str(option.text)}
              </button>
            );
          })}
        </div>
        <aside className="card feedback">
          <em className="badge">{picked === null ? "WAITING" : correct ? "回答正确" : "再想想看 · " + letter}</em>
          <h3>{picked === null ? str(props.waitingTitle) : correct ? str(props.rightTitle) : str(props.wrongTitle)}</h3>
          <p>{picked === null ? str(props.waitingBody) : correct ? str(props.rightBody) : str(props.wrongBody)}</p>
        </aside>
      </div>
    </article>
  );
}

export function Workbench(props: Record<string, unknown>) {
  const segments = recs(props.segments);
  const readout = useReadout();
  const [highlight, setHighlight] = useState(true);
  const [copied, setCopied] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [sec, setSec] = useState(1.6);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSec((value) => (value + 0.1) % 5), 100);
    return () => window.clearInterval(timer);
  }, [playing]);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1200);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const text = segments.length ? segments.map((segment) => str(segment.text)).join("") : str(props.prompt);
  if (!text) return <Empty label="workbench" />;
  return (
    <article className="canvas" onMouseMove={readout.onMouseMove}>
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <div className="title-row">
        <h2>{str(props.headline)}</h2>
        {str(props.pill) ? <em className="badge">{str(props.pill)}</em> : null}
      </div>
      <div className="split2 work">
        <div>
          <div className="tool-row">
            <span>INPUT · PROMPT</span>
            <button type="button" className={highlight ? "on" : ""} onClick={() => setHighlight((value) => !value)}>
              结构高亮
            </button>
            <button
              type="button"
              onClick={() => {
                const clip = navigator.clipboard;
                if (!clip) return;
                void clip.writeText(text).then(() => setCopied(true), () => setCopied(false));
              }}
            >
              {copied ? "已复制" : "复制"}
            </button>
          </div>
          <div className={highlight ? "terminal" : "terminal plain"}>
            {segments.length ? (
              <p>
                {segments.map((segment, index) => (
                  <span key={index} className={"seg " + (str(segment.kind) || "plain")}>
                    {str(segment.text)}
                  </span>
                ))}
              </p>
            ) : (
              <p>{text}</p>
            )}
            <div className="legend">
              <span>镜头与运镜</span>
              <span>主体与细节</span>
              <span>环境与光影</span>
            </div>
          </div>
        </div>
        <div>
          <div className="tool-row">
            <span>OUTPUT · 产物</span>
            <span>{str(props.outputMeta)}</span>
          </div>
          <div className={playing ? "preview playing" : "preview"}>
            <div className="scene">
              <b className="actor">🎅🎁</b>
              <span>{str(props.outputCaption)}</span>
            </div>
            <div className="transport">
              <button type="button" onClick={() => setPlaying((value) => !value)}>
                {playing ? "暂停" : "播放"}
              </button>
              <span>{"0:0" + Math.floor(sec) + " / 0:05"}</span>
              <i className="scrub">
                <b style={{ width: (sec / 5) * 100 + "%" }} />
              </i>
            </div>
          </div>
        </div>
      </div>
      <p className="readout">{readout.text}</p>
    </article>
  );
}

export function Chapter(props: Record<string, unknown>) {
  const headline = str(props.headline);
  const readout = useReadout();
  if (!headline) return <Empty label="chapter" />;
  return (
    <article className="canvas chapter" onMouseMove={readout.onMouseMove}>
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <i className="corner tl" />
      <i className="corner tr" />
      <i className="corner bl" />
      <i className="corner br" />
      {str(props.pill) ? <em className="badge">{str(props.pill)}</em> : null}
      <h2>
        <Headline text={headline} mark={str(props.mark)} />
      </h2>
      {str(props.sub) ? <p className="lead">{str(props.sub)}</p> : null}
      <b className="watermark">{str(props.watermark)}</b>
      <p className="readout">{readout.text}</p>
    </article>
  );
}

export function Docs(props: Record<string, unknown>) {
  const readout = useReadout();
  const [zoom, setZoom] = useState<"" | "left" | "right">("");
  useEffect(() => {
    if (!zoom) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setZoom("");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);
  if (!str(props.leftBody) && !str(props.rightBody)) return <Empty label="docs" />;
  const title = zoom === "left" ? str(props.leftTitle) : str(props.rightTitle);
  const body = zoom === "left" ? str(props.leftBody) : str(props.rightBody);
  return (
    <article className="canvas" onMouseMove={readout.onMouseMove}>
      <header className="bar">
        <span>{str(props.kicker)}</span>
        <span>{str(props.meta)}</span>
      </header>
      <div className="title-row">
        <h2>{str(props.headline)}</h2>
      </div>
      <div className="split2">
        <section className="card doc">
          <h3>{str(props.leftTitle)}</h3>
          <p>{str(props.leftHint)}</p>
          <p>{str(props.leftBody)}</p>
          <button type="button" onClick={() => setZoom("left")}>
            放大
          </button>
        </section>
        <section className="card doc on">
          <h3>{str(props.rightTitle)}</h3>
          <p>{str(props.rightHint)}</p>
          <p>{str(props.rightBody)}</p>
          <button type="button" onClick={() => setZoom("right")}>
            放大
          </button>
        </section>
      </div>
      {zoom ? (
        <div className="zoom" role="dialog" aria-label={title}>
          <button type="button" onClick={() => setZoom("")}>
            关闭
          </button>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ) : null}
      <p className="readout">{readout.text}</p>
    </article>
  );
}
