import { parseDeck, systemIds, templateIds, type Deck, type SystemId, type TemplateId } from "./deck";
import { systemMeta } from "./systems";

function isSystem(value: string): value is SystemId {
  return (systemIds as readonly string[]).includes(value);
}

function isTemplate(value: string): value is TemplateId {
  return (templateIds as readonly string[]).includes(value);
}

function fileStub(filename: string) {
  const base = filename.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return base || "imported-" + Date.now().toString(36);
}

function finish(raw: unknown): Deck {
  try {
    return parseDeck(raw);
  } catch (error) {
    const message = error instanceof Error ? error.message : "格式不对";
    throw new Error("无法读入这份稿：" + message);
  }
}

function asRecord(value: unknown, label: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(label);
  return value as Record<string, unknown>;
}

function asSlides(value: unknown) {
  if (!Array.isArray(value)) throw new Error("缺少 slides");
  return value.map((slide, index) => {
    const rec = asRecord(slide, "第 " + (index + 1) + " 页不是对象");
    const template = rec.template;
    if (typeof template !== "string" || !isTemplate(template)) {
      throw new Error("第 " + (index + 1) + " 页的 template 不认识");
    }
    const props = rec.props;
    return {
      id: typeof rec.id === "string" && rec.id ? rec.id : "s" + (index + 1),
      title: typeof rec.title === "string" && rec.title ? rec.title : "未命名",
      template,
      props: props && typeof props === "object" && !Array.isArray(props) ? props : {},
    };
  });
}

function tokensOf(value: unknown, system: SystemId) {
  const base = systemMeta[system].tokens;
  if (!value || typeof value !== "object" || Array.isArray(value)) return base;
  const rec = value as Record<string, unknown>;
  return {
    ink: typeof rec.ink === "string" ? rec.ink : base.ink,
    accent: typeof rec.accent === "string" ? rec.accent : base.accent,
    bg: typeof rec.bg === "string" ? rec.bg : base.bg,
  };
}

function hostsOf(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function normalizeJson(data: unknown, filename: string): unknown {
  if (Array.isArray(data)) {
    const slides = asSlides(data);
    if (slides.length === 0) throw new Error("这份稿里没有页面");
    return {
      id: fileStub(filename),
      title: filename.replace(/\.[^.]+$/, "") || "导入的稿",
      system: "launch",
      hosts: [],
      tokens: systemMeta.launch.tokens,
      sections: [{ id: "main", title: "正文", slides }],
    };
  }
  const rec = asRecord(data, "JSON 需要是一套稿，或一组幻灯片");
  if (rec.deck && typeof rec.deck === "object") return normalizeJson(rec.deck, filename);
  if (rec.system !== undefined && (typeof rec.system !== "string" || !isSystem(rec.system))) {
    throw new Error("未知设计系统：" + String(rec.system));
  }
  const system: SystemId = typeof rec.system === "string" && isSystem(rec.system) ? rec.system : "launch";
  const sections = Array.isArray(rec.sections)
    ? rec.sections.map((section, index) => {
        const item = asRecord(section, "章节格式不对");
        return {
          id: typeof item.id === "string" && item.id ? item.id : "sec-" + (index + 1),
          title: typeof item.title === "string" && item.title ? item.title : "章节",
          slides: asSlides(item.slides),
        };
      })
    : [{ id: "main", title: "正文", slides: asSlides(rec.slides) }];
  if (sections.every((section) => section.slides.length === 0)) throw new Error("这份稿里没有页面");
  return {
    id: typeof rec.id === "string" && rec.id ? rec.id : fileStub(filename),
    title: typeof rec.title === "string" && rec.title ? rec.title : "导入的稿",
    system,
    hosts: hostsOf(rec.hosts),
    tokens: tokensOf(rec.tokens, system),
    sections,
  };
}

function parseScalar(raw: string): unknown {
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) return raw.slice(1, -1);
  if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
  if (raw === "true") return true;
  if (raw === "false") return false;
  return raw;
}

function markdownToRaw(source: string, filename: string): unknown {
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const meta: Record<string, string> = {};
  let body = text;
  if (body.startsWith("---")) {
    const end = body.indexOf("\n---", 3);
    if (end !== -1) {
      for (const line of body.slice(3, end).split("\n")) {
        const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
        if (match) meta[match[1]] = match[2].trim();
      }
      body = body.slice(end + 4).replace(/^\n/, "");
    }
  }

  type Draft = { title: string; template: string; props: Record<string, unknown>; listKey: string };
  const sections: { id: string; title: string; slides: Draft[] }[] = [];
  let section = { id: "main", title: "正文", slides: [] as Draft[] };
  let slide: Draft | null = null;
  let fence: string[] | null = null;
  let count = 0;

  function flush() {
    if (!slide) return;
    if (!slide.template) {
      if (Array.isArray(slide.props.items)) slide.template = "bullets";
      else if (typeof slide.props.src === "string") slide.template = "figure";
      else if (typeof slide.props.text === "string") slide.template = "quote";
      else slide.template = "title";
    }
    if (!isTemplate(slide.template)) throw new Error("「" + slide.title + "」的 template 不认识：" + slide.template);
    if (Object.keys(slide.props).length === 0) slide.props.headline = slide.title;
    section.slides.push(slide);
    slide = null;
  }

  for (const rawLine of body.split("\n")) {
    if (fence) {
      if (rawLine.trim().startsWith("```")) {
        let data: unknown;
        try {
          data = JSON.parse(fence.join("\n"));
        } catch {
          throw new Error("「" + (slide?.title ?? "这一页") + "」里的 json 代码块读不了");
        }
        const obj = asRecord(data, "json 代码块需要是对象");
        if (slide) slide.props = { ...slide.props, ...obj };
        fence = null;
      } else fence.push(rawLine);
      continue;
    }
    const line = rawLine.trim();
    if (!line || line === "---") continue;
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      if (lang && lang !== "json") throw new Error("代码块只支持 json");
      fence = [];
      continue;
    }
    if (line.startsWith("# ")) {
      flush();
      if (section.slides.length) sections.push(section);
      const title = line.slice(2).trim() || "章节";
      section = { id: "sec-" + (sections.length + 1), title, slides: [] };
      continue;
    }
    if (line.startsWith("## ")) {
      flush();
      count += 1;
      slide = { title: line.slice(3).trim() || "未命名", template: "", props: {}, listKey: "items" };
      continue;
    }
    if (!slide) {
      count += 1;
      slide = { title: "未命名", template: "", props: {}, listKey: "items" };
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const current = slide.props[slide.listKey];
      const list = Array.isArray(current) ? [...current] : [];
      list.push(line.slice(2).trim());
      slide.props[slide.listKey] = list;
      continue;
    }
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) throw new Error("读不懂这一行：" + line);
    const key = match[1];
    const value = match[2].trim();
    if (!value) {
      slide.listKey = key;
      continue;
    }
    if (key === "template") slide.template = value;
    else slide.props[key] = parseScalar(value);
  }
  if (fence) throw new Error("json 代码块没有结束");
  flush();
  if (section.slides.length) sections.push(section);
  const slides = sections.flatMap((item) => item.slides);
  if (slides.length === 0) throw new Error("这份 Markdown 里没有页面");

  const system = meta.system && isSystem(meta.system) ? meta.system : "launch";
  if (meta.system && !isSystem(meta.system)) throw new Error("未知设计系统：" + meta.system);
  const tokens = {
    ...systemMeta[system].tokens,
    ...(meta.ink ? { ink: meta.ink } : {}),
    ...(meta.accent ? { accent: meta.accent } : {}),
    ...(meta.bg ? { bg: meta.bg } : {}),
  };
  return {
    id: meta.id || fileStub(filename),
    title: meta.title || filename.replace(/\.[^.]+$/, "") || "导入的稿",
    system,
    hosts: meta.hosts ? meta.hosts.split(",").map((item) => item.trim()).filter(Boolean) : [],
    tokens,
    sections: sections.map((item, index) => ({
      id: item.id,
      title: item.title,
      slides: item.slides.map((page, pageIndex) => ({
        id: "p-" + index + "-" + pageIndex,
        title: page.title,
        template: page.template,
        props: page.props,
      })),
    })),
  };
}

export function deckFromText(filename: string, text: string): Deck {
  const trimmed = text.trim();
  const lower = filename.toLowerCase();
  const asJson = lower.endsWith(".json") || (!lower.endsWith(".md") && !lower.endsWith(".markdown") && (trimmed.startsWith("{") || trimmed.startsWith("[")));
  if (asJson) {
    let data: unknown;
    try {
      data = JSON.parse(trimmed);
    } catch {
      throw new Error("JSON 格式不对");
    }
    return finish(normalizeJson(data, filename));
  }
  return finish(markdownToRaw(text, filename));
}

export async function deckFromFile(file: File): Promise<Deck> {
  return deckFromText(file.name, await file.text());
}
