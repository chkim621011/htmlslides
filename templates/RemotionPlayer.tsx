"use client";

import { Player } from "@remotion/player";
import type { ComponentType } from "react";
import { Intro } from "../themes/demo/scenes/Intro";
import { Empty, str } from "./fields";

const scenes: Record<string, ComponentType<{ title: string }>> = {
  Intro,
};

export function RemotionSlide(props: Record<string, unknown>) {
  const scene = str(props.scene);
  const Comp = scenes[scene];
  const duration = typeof props.duration === "number" ? props.duration : 90;
  const title = str(props.title);
  if (!Comp || !title) return <Empty label="remotion" />;
  return (
    <div className="player">
      <Player
        component={Comp as ComponentType<Record<string, unknown>>}
        inputProps={{ title }}
        durationInFrames={duration}
        fps={30}
        compositionWidth={1280}
        compositionHeight={720}
        style={{ width: "100%", height: "100%" }}
        controls
      />
    </div>
  );
}
