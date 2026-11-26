import type { Deck } from "../../lib/deck";

export const deck: Deck = {
  id: "demo",
  title: "发布",
  system: "launch",
  hosts: ["launch.slides.app"],
  tokens: {
    ink: "#1c1b19",
    accent: "#d6f25c",
    bg: "#f6f3ec",
  },
  sections: [
    {
      id: "open",
      title: "开场",
      slides: [
        {
          id: "cover",
          title: "封面",
          template: "title",
          props: {
            kicker: "2026",
            headline: "把它做出来",
            sub: "一个域名，一套主题稿。",
          },
        },
        {
          id: "why",
          title: "为什么是现在",
          template: "bullets",
          props: {
            kicker: "开场",
            headline: "三件事先定下来",
            items: ["同一套应用，按域名换稿", "左边是目录，右边是这一页", "顶上的条按页前进"],
          },
        },
      ],
    },
    {
      id: "plan",
      title: "方案",
      slides: [
        {
          id: "moves",
          title: "三步",
          template: "split",
          props: {
            kicker: "做法",
            headline: "先有舞台",
            body: "目录、进度和这一页共用一个序号。",
            aside: ["壳", "模板", "场景"],
          },
        },
        {
          id: "numbers",
          title: "三个数字",
          template: "chart",
          props: {
            kicker: "第一版",
            headline: "够用的数量",
            series: [
              { label: "模板", value: 7 },
              { label: "主题", value: 1 },
              { label: "域名", value: 1 },
            ],
          },
        },
        {
          id: "line",
          title: "一句",
          template: "quote",
          props: {
            text: "进度按页走。点击只翻这一页。",
            by: "舞台规则",
          },
        },
        {
          id: "ask",
          title: "这一页",
          template: "steps",
          props: {
            beats: ["先做舞台", "再填模板", "最后放动画"],
          },
        },
        {
          id: "intro",
          title: "片头",
          template: "remotion",
          props: {
            scene: "Intro",
            duration: 90,
            title: "把它做出来",
          },
        },
      ],
    },
  ],
};
