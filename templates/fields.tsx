export function str(value: unknown) {
  return typeof value === "string" ? value : "";
}

export function strList(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export function recs(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is Record<string, unknown> => Boolean(item) && typeof item === "object" && !Array.isArray(item),
  );
}

export function Empty({ label }: { label: string }) {
  return (
    <article className="slide">
      <p className="kicker">{label}</p>
      <h2>这一页还没有内容</h2>
    </article>
  );
}
