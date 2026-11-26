import type { Deck } from "../../lib/deck";

const prompt = `// system_prompt.json
{
  "role": "Brand_Analytics_Agent",
  "constraints": [
    "所有数据结论必须附带来源字段",
    "禁止编造未检索到的季度营收数字",
    "输出必须严格符合 ReportSchema v2"
  ],
  "tools": ["search_web", "query_cohort_sql"],
  "fallback": "当置信度 < 0.7 时触发人工复核"
}`;

export const deck: Deck = {
  id: "blueprint",
  title: "Prompt 蓝图",
  system: "blueprint",
  hosts: ["blueprint.slides.app"],
  tokens: { ink: "#0f1115", accent: "#16c653", bg: "#ffffff" },
  sections: [
    {
      id: "ch01",
      title: "CH01 为什么懂 PE",
      slides: [
        {
          id: "docs",
          title: "烂 vs 好 prompt",
          template: "docs",
          props: {
            kicker: "同一需求",
            meta: "两种结果",
            headline: "同一个需求，两个 prompt",
            leftTitle: "烂 Prompt",
            leftHint: "「帮我分析下小红书」",
            leftBody:
              "自己的内容种草功能如果做起来，品牌方在小红书投广告的必要性就会下降。\n\n这是一条危险的链：广告越繁荣，越像在加速被替代。\n\n2025 年上半年日均新增笔记约 700 万篇。传统优势在时尚和美妆；增速更快的是二次元、游戏和短剧。\n\n月均搜索渗透率大约 70%，商业闭环和站外流失还在互相拉扯。",
            rightTitle: "好 Prompt",
            rightHint: "五条原则都在",
            rightBody:
              "模块 / 机制 / 数据 / 切入点\n\n电商闭环（乘风）：从开店到销售一条链路。破千万商家数是去年的 4.8 倍。切入点是 GMV 预测。\n\n专业号：沉淀粉丝和打卡资产。切入点是主页内容规划。\n\n聚光投放：信息流加搜索定向。切入点是出价。\n\n月活超过 3 亿，95 后大约一半。主场景是消费决策搜索，以及从种草到购买。",
          },
        },
      ],
    },
    {
      id: "ch02",
      title: "CH02 USER PROMPT",
      slides: [
        {
          id: "video",
          title: "文生视频",
          template: "workbench",
          props: {
            kicker: "文生视频 · 复杂版",
            meta: "镜头 / 光影",
            headline: "文生视频 · 复杂版",
            pill: "镜头和光影拉满",
            outputMeta: "9:16 · 5.0s · FISHEYE",
            outputCaption: "室内电梯走廊 · 鱼眼广角",
            segments: [
              { kind: "sub", text: "圣诞老人以站立姿态出现在室内走廊场景里" },
              { kind: "plain", text: "，通过" },
              { kind: "cam", text: "鱼眼镜头呈现独特视角" },
              { kind: "plain", text: "。" },
              { kind: "sub", text: "圣诞老人头上戴着圣诞帽，手里拿着一个毛绒材质的红色礼物盒，眼神温和" },
              { kind: "plain", text: "。" },
              { kind: "env", text: "背景是带黄铜把手的浅色木门，左侧能看见电梯面板，地面是浅色大理石，天花有嵌入式灯" },
              { kind: "plain", text: "，整体是奇幻又有生活气的画面。" },
              { kind: "cam", text: "圣诞老人向镜头走来，敲了敲镜头，再开心地把礼物转向镜头。" },
            ],
          },
        },
        {
          id: "levels",
          title: "五大原则",
          template: "tabs",
          props: {
            kicker: "User prompt · L0 → L5",
            meta: "点击层级",
            headline: "五大原则，逐步加码",
            checks: ["清晰任务边界", "专业角色设定", "业务上下文", "严格输出格式", "给出示例"],
            tabs: [
              {
                label: "L0 原始版",
                prompt: "帮我分析下小红书。",
                score: "24%",
                done: 0,
                note: "没有视角、目标和格式，模型只能写成一篇泛泛的长文。",
              },
              {
                label: "L1 清晰任务",
                prompt: "【任务】分析小红书的商业化变现路径，重点看电商闭环、专业号和聚光投放。",
                score: "48%",
                done: 1,
                note: "范围清楚了，输出开始收束，但还没有决策视角。",
              },
              {
                label: "L2 设置角色",
                prompt: "【角色】你是一位消费互联网与内容电商的商业分析师。\n【任务】拆开三大商业化模块的增长逻辑和商家痛点。",
                score: "66%",
                done: 2,
                note: "角色一把行业词和因果推理带进来了。",
              },
              {
                label: "L3 补充上下文",
                prompt: "【角色】消费互联网商业分析师\n【背景】读者是准备做小红书工具的 SaaS 团队，要找愿意付费的切入点。\n【任务】拆开三大模块，以及对应的工具机会。",
                score: "82%",
                done: 3,
                note: "补上读者和业务之后，结论开始能拿去做事。",
              },
              {
                label: "L5 格式 + 示例",
                prompt:
                  "【角色】消费互联网商业分析师\n【背景】读者是准备做小红书工具的 SaaS 团队。\n【任务】输出「模块 / 核心机制 / 关键数据 / 商业切入点」四列表。\n【格式】Markdown 表格 + 3 条用户洞察，数据要带来源。\n【示例】电商闭环 | 一站式投放 | 破千万商家 4.8x | GMV 预测",
                score: "96%",
                done: 5,
                note: "五条都在：结构稳定，可以直接收成周报或这一页演示稿。",
                open: true,
              },
            ],
          },
        },
      ],
    },
    {
      id: "ch03",
      title: "CH03 SYSTEM PROMPT",
      slides: [
        {
          id: "chapter",
          title: "把规则固化",
          template: "chapter",
          props: {
            kicker: "Chapter 03",
            meta: "System prompt",
            pill: "CHAPTER 03",
            headline: "System Prompt\n把规则固化",
            sub: "从一次性的需求，变成可以复用、可以约束、可以治理的能力。",
            watermark: "03",
          },
        },
        {
          id: "rules",
          title: "API 规则",
          template: "points",
          props: {
            kicker: "System prompt · Architecture",
            meta: "生产级",
            headline: "API · Tool · Agent 规则固化",
            code: prompt,
            items: [
              { num: "01", title: "INTENT LOCK", body: "先锁住分析框架和禁止事项，避免多轮之后漂走。" },
              { num: "02", title: "TOOL CALLING", body: "需要数字时调用查询，不在模型里现编一张表。" },
              { num: "03", title: "SCHEMA VALIDATION", body: "输出先过 JSON 校验，再渲染成卡片或视频帧。" },
            ],
          },
        },
      ],
    },
  ],
};
