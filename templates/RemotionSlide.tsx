"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const View = dynamic(() => import("./RemotionPlayer").then((mod) => mod.RemotionSlide), {
  ssr: false,
});

export function RemotionSlide(props: Record<string, unknown>) {
  const PlayerView = View as ComponentType<Record<string, unknown>>;
  return <PlayerView {...props} />;
}
