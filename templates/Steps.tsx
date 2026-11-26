"use client";

import { useState } from "react";
import { Empty, strList } from "./fields";

export function Steps(props: Record<string, unknown>) {
  const beats = strList(props.beats);
  const [beat, setBeat] = useState(0);
  if (beats.length === 0) return <Empty label="steps" />;
  const next = () => setBeat((n) => Math.min(n + 1, beats.length - 1));
  return (
    <button className="steps" type="button" onClick={next}>
      <div className="beats">
        {beats.map((item, i) => (
          <span key={item} className={i === beat ? "now" : undefined}>
            {i + 1} {item}
          </span>
        ))}
      </div>
      <h2>{beats[beat]}</h2>
      <p className="sub">{beat === beats.length - 1 ? "已到这一页的最后一步" : "点击看下一步"}</p>
    </button>
  );
}
