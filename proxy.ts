import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const hosts: Record<string, string> = {
  "launch.slides.app": "demo",
  "obsidian.slides.app": "obsidian",
  "editorial.slides.app": "editorial",
  "kinetic.slides.app": "kinetic",
  "blueprint.slides.app": "blueprint",
};

export function proxy(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const name = host.split(":")[0];
  const id = hosts[name];
  if (!id) return NextResponse.next();
  if (req.nextUrl.pathname !== "/") return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/t/" + id;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
