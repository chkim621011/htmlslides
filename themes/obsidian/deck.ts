import type { Deck } from "../../lib/deck";

const route = `const route = await classifyIntent({
  query: userPrompt,
  contextWindow: "4k_compressed",
  fallback: "direct_rag"
});`;

const planner = `while (!state.done && step < 6) {
  const action = await planNextStep(state);
  state.push(await execute(action));
}`;

const sandbox = `const result = await sandbox.invoke({
  tool: "sql_query_readonly",
  timeoutMs: 3000,
  schema: OutputSchema
});`;

const renderer = `window.__SLIDE_API__.setFrame(frame);
render("ObsidianSlide", verified);`;

export const deck: Deck = {
  id: "obsidian",
  title: "AI Agent 底层架构",
  system: "obsidian",
  hosts: ["obsidian.slides.app"],
  tokens: { ink: "#fafafa", accent: "#22d3ee", bg: "#09090b" },
  sections: [
    {
      id: "open",
      title: "开场",
      slides: [
        {
          id: "cover",
          title: "封面",
          template: "cover",
          props: {
            kicker: "Obsidian Grid",
            meta: "架构拆解 · 16:9",
            headline: "AI Agent 底层架构\n从单次对话到多步闭环",
            sub: "面向技术分享与产品架构拆解的高对比度暗黑演示。网页上可以点，内容也可以直接改。",
            chips: ["SCENE · 硬核科技 / 架构拆解", "ENGINE · HTML + Remotion", "← / → 翻页"],
          },
        },
      ],
    },
    {
      id: "arch",
      title: "架构",
      slides: [
        {
          id: "nodes",
          title: "四层闭环",
          template: "nodes",
          props: {
            kicker: "02 · Interactive architecture",
            meta: "点击节点查看",
            headline: "四层核心执行闭环",
            sub: "点左侧任意节点，右侧会换成这一层的职责和数据结构。",
            nodes: [
              {
                index: "01",
                title: "Perception & Intent Router",
                desc: "多模态输入解析、上下文压缩与任务意图分类",
                badge: "MODULE 01 // ROUTER",
                detail: "在进入复杂推理前，使用轻量模型完成意图识别与槽位提取，将 80% 简单查询直接分流，大幅降低延迟与 Token 成本。",
                code: route,
              },
              {
                index: "02",
                title: "Planner & ReAct Loop",
                desc: "任务拆解、工具选择与反思重试机制",
                badge: "MODULE 02 // PLANNER",
                detail: "基于当前目标动态拆解子任务，结合执行观测结果决定继续调用工具，还是终止并返回答案。",
                code: planner,
              },
              {
                index: "03",
                title: "Tool Sandbox & Memory",
                desc: "API 沙箱调用、短期工作记忆与向量检索",
                badge: "MODULE 03 // SANDBOX",
                detail: "所有外部 API、代码执行与数据库检索都在受控沙箱里运行，强制 JSON Schema 校验，并写入分层记忆。",
                code: sandbox,
              },
              {
                index: "04",
                title: "Deterministic Renderer",
                desc: "结构化输出校验与 UI / 视频画布渲染",
                badge: "MODULE 04 // RENDERER",
                detail: "把结构化结果绑到声明式 UI 或 Remotion 帧序列，让交互演示和视频成片用同一套画面。",
                code: renderer,
              },
            ],
          },
        },
        {
          id: "compare",
          title: "范式对比",
          template: "compare",
          props: {
            kicker: "03 · Paradigm comparison",
            meta: "切换视角",
            headline: "传统 Workflow vs 自主 Agent",
            leftTag: "TRADITIONAL",
            rightTag: "AGENTIC",
            modes: [
              {
                label: "架构视角",
                leftTitle: "静态编排工作流",
                leftItems: [
                  "所有分支在开发期写死，场景一多，维护成本就跟着涨",
                  "遇到异常输入或工具报错就中断，没有自我修正",
                  "适合步骤完全固定、合规要求很高的批处理",
                ],
                rightTitle: "目标驱动智能体",
                rightItems: [
                  "给定目标和工具集，由模型动态决定执行顺序",
                  "观察结果之后可以反思，报错后调整参数再试",
                  "用评测集和护栏把柔性智能收在可控范围内",
                ],
              },
              {
                label: "产品落地视角",
                leftTitle: "传统表单与菜单",
                leftItems: [
                  "用户得先学会系统，再自己在多层菜单里把操作拼起来",
                  "长尾需求盖不住，每加一个功能就要改一版界面",
                  "交付的是工具，决策和搬运都留给用户",
                ],
                rightTitle: "意图驱动交付",
                rightItems: [
                  "用户直接说想要的结果，Agent 在后台编排跨系统调用",
                  "界面退到后面，只在需要确认时弹出一张卡片",
                  "交付的是结果，壁垒变成领域工作流",
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "result",
      title: "结果",
      slides: [
        {
          id: "metrics",
          title: "核心指标",
          template: "metrics",
          props: {
            kicker: "04 · Telemetry",
            meta: "工程优化之后",
            headline: "工程优化后的核心指标",
            sub: "数字和进度条都写在这一页的内容里，改一个数，画面会跟着变。",
            kpis: [
              { value: "68", unit: "%", label: "首字响应延迟降低（TTFT）" },
              { value: "4.2", unit: "×", label: "复杂多步任务一次通过率提升" },
              { value: "0.03", unit: "$", label: "单次完整闭环的平均成本" },
            ],
            bars: [
              { label: "Prompt Caching 命中", value: 92 },
              { label: "工具调用 Schema 准确率", value: 96 },
              { label: "端到端零介入率", value: 84 },
            ],
          },
        },
        {
          id: "points",
          title: "三条原则",
          template: "points",
          props: {
            kicker: "05 · Takeaways",
            meta: "可以马上用",
            headline: "三条可立即落地的原则",
            asideKicker: "PIP SLOT",
            aside: "口播画中画留白区",
            asideNote: "底部留给字幕，右侧留给讲者。按设计系统，安全区大约是画面底部 15%。",
            items: [
              { num: "01", title: "先画状态机，再写 Prompt", body: "把不确定性关在单个推理节点里，主干流程用代码守住。" },
              { num: "02", title: "评测集即产品规格书", body: "没有自动化 Eval 的 Agent 迭代，只是在盲目抽卡。" },
              { num: "03", title: "一套 HTML，双模输出", body: "录屏用交互，成片走 Remotion 帧渲染，不用把版式做两遍。" },
            ],
          },
        },
      ],
    },
  ],
};
