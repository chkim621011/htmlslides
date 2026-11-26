import * as esbuild from "esbuild";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const cssPlugin = {
  name: "inline-css",
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, async (args) => {
      const css = await readFile(args.path, "utf8");
      return {
        contents: `(() => { const el = document.createElement("style"); el.textContent = ${JSON.stringify(css)}; document.head.appendChild(el); })();`,
        loader: "js",
      };
    });
  },
};

await esbuild.build({
  absWorkingDir: root,
  entryPoints: ["viewer/main.tsx"],
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["es2022"],
  outfile: "public/viewer.js",
  jsx: "automatic",
  minify: true,
  legalComments: "none",
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.NEXT_PUBLIC_SLIDE_VIEWER": '"1"',
  },
  plugins: [
    cssPlugin,
    {
      name: "direct-player",
      setup(build) {
        build.onResolve({ filter: /RemotionSlide$/ }, (args) => {
          if (args.importer.endsWith(`${path.sep}templates${path.sep}index.tsx`)) {
            return { path: path.join(root, "templates/RemotionPlayer.tsx") };
          }
          return null;
        });
      },
    },
  ],
});
