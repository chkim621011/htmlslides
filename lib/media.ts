export const assetByteLimit = 700 * 1024;

export function mediaKind(src: string): "video" | "image" {
  const value = src.trim();
  if (value.startsWith("data:video/")) return "video";
  const path = value.split(/[?#]/)[0].toLowerCase();
  if (/\.(mp4|webm|mov|m4v)$/.test(path)) return "video";
  return "image";
}

export function safeMediaSrc(src: string) {
  const value = src.trim();
  if (value.startsWith("data:image/") || value.startsWith("data:video/")) return value;
  if (value.startsWith("https://") || value.startsWith("http://")) return value;
  if (value.startsWith("assets/")) return "/" + value;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  return "";
}

export function assetFileName(name: string) {
  const base = name.split(/[/\\]/).pop() || "file";
  return base.replace(/[^\w.\-]+/g, "-");
}
