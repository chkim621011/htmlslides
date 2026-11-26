"use client";

import type { Slide } from "../lib/deck";
import { templates } from "../templates";
import { Empty } from "../templates/fields";

export function Stage({ slide, system }: { slide: Slide; system: string }) {
  const View = templates[slide.template];
  return (
    <div className="frame" data-system={system}>
      {View ? <View key={slide.id} {...slide.props} /> : <Empty label={slide.template} />}
    </div>
  );
}
