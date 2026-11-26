import type { Deck } from "../../lib/deck";

export const deck: Deck = {
  id: "editorial",
  title: "从流量红利到价值系统",
  system: "editorial",
  hosts: ["editorial.slides.app"],
  tokens: { ink: "#1c1917", accent: "#c84b31", bg: "#f4efe4" },
  sections: [
    {
      id: "open",
      title: "封面",
      slides: [
        {
          id: "cover",
          title: "封面",
          template: "cover",
          props: {
            kicker: "Editorial Paper",
            meta: "VOL. 01 · ESSAY",
            headline: "从流量红利\n到价值系统",
            sub: "为深度口播、商业复盘和方法论专栏准备的纸感版式。版式退后，观点走到前面。",
            toc: [
              { num: "01", title: "核心命题与视角切换" },
              { num: "02", title: "三层增长模型拆解" },
              { num: "03", title: "年度留存数据叙事" },
              { num: "04", title: "结语与画中画留白" },
            ],
          },
        },
      ],
    },
    {
      id: "body",
      title: "正文",
      slides: [
        {
          id: "lens",
          title: "三种透镜",
          template: "tabs",
          props: {
            kicker: "Chapter 01 · Perspective",
            meta: "点击切换",
            headline: "同一个问题，三种观察透镜",
            tabs: [
              {
                label: "Ⅰ. 用户心智",
                quote: "“用户从来不为功能清单买单，他们只为确定性的结果与省下的时间买单。”",
                cite: "LENS 01 · USER MENTAL MODEL",
                title: "降低认知税，而非堆砌特性",
                body: "信息已经过载。每一次多余的选择都在消耗信任。先删掉 60% 的次要信息，再放大唯一的主张。",
                foot: "KEY SIGNAL → 首次体验 30 秒内完成价值闭环",
              },
              {
                label: "Ⅱ. 商业复利",
                quote: "“真正健康的增长，不是靠预算堆出来的脉冲，而是靠留存滚出来的斜率。”",
                cite: "LENS 02 · COMPOUNDING ECONOMICS",
                title: "把一次性流量沉淀为资产",
                body: "每一次分享如果能变成可搜索、可复用的结构，获客成本会随时间下降，生命周期价值会抬上去。",
                foot: "KEY SIGNAL → 自然流量占比超过 60%",
              },
              {
                label: "Ⅲ. 组织执行",
                quote: "“战略如果不能翻译成一线每天可执行的动作，就只是一张墙上的海报。”",
                cite: "LENS 03 · EXECUTION SYSTEM",
                title: "用设计系统固化团队下限",
                body: "把版式、节奏和数据表达收成一套系统，用两成时间做到九十分，剩下的精力留给判断。",
                foot: "KEY SIGNAL → 单期制作周期缩短 65%",
              },
            ],
          },
        },
        {
          id: "matrix",
          title: "三层护城河",
          template: "columns",
          props: {
            kicker: "Chapter 02 · Matrix",
            meta: "点击分栏",
            headline: "长期主义产品的三层护城河",
            sub: "点任意一栏，把它收成当前正在讲的那一层。",
            columns: [
              {
                kicker: "LAYER 01 · ACQUISITION",
                title: "内容信任入口",
                body: "用可复用的方法论和模板建立专业权威，代替高价买量。",
                metric: "3.4×",
                metricLabel: "自然搜索与口碑转化占比",
              },
              {
                kicker: "LAYER 02 · WORKFLOW",
                title: "工作流嵌入",
                body: "成为每天高频动作的默认起点，数据和模板会随使用沉淀下来。",
                metric: "78%",
                metricLabel: "90 日核心场景周活跃留存",
              },
              {
                kicker: "LAYER 03 · ECOSYSTEM",
                title: "复利飞轮",
                body: "用户产出的资产回到社区和模板库，供给的边际成本越来越低。",
                metric: "128%",
                metricLabel: "年度净金额留存率",
              },
            ],
          },
        },
        {
          id: "quarters",
          title: "季度复利",
          template: "story",
          props: {
            kicker: "Chapter 03 · Data",
            meta: "点击柱子",
            headline: "季度复利曲线与拐点",
            source: "SOURCE · INTERNAL COHORT STUDY · 2026",
            points: [
              {
                label: "Q1",
                value: 32,
                tag: "Q1 BASELINE",
                title: "冷启动与种子用户访谈",
                body: "聚焦 50 位核心种子用户，验证痛点，砍掉 4 个伪需求，把主张收成一句。",
              },
              {
                label: "Q2",
                value: 48,
                tag: "Q2 ITERATION",
                title: "打磨首日体验与交付路径",
                body: "重构新手引导和内容结构，次周留存提升 16 个百分点，复访开始稳定。",
              },
              {
                label: "Q3",
                value: 79,
                tag: "Q3 INFLECTION",
                title: "模板化工作流上线，触发自然传播",
                body: "核心方法收成一键可运行的模板，一次分享带来的二次复用升到 2.8 倍。",
                open: true,
              },
              {
                label: "Q4",
                value: 94,
                tag: "Q4 COMPOUNDING",
                title: "生态复利与品牌心智",
                body: "用户自己产出的衍生模板超过 300 套，自然留存指数停在 94。",
              },
            ],
          },
        },
      ],
    },
    {
      id: "end",
      title: "结语",
      slides: [
        {
          id: "epilogue",
          title: "少即是多",
          template: "cover",
          props: {
            kicker: "Epilogue",
            meta: "留给讲者",
            headline: "少即是多。\n让版式退后一步，\n让观点走到台前。",
            mark: "观点",
            sub: "这一套是给中长视频的深度口播用的。右侧和底部留着人像和字幕。",
            hook: "口播人像\n公众号卡片区",
            hookNote: "底部约 15% 留给字幕",
          },
        },
      ],
    },
  ],
};
