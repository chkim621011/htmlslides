import { spawn } from "node:child_process";
import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outfile = path.join(root, "scripts/.emit-sites.mjs");

await esbuild.build({
  absWorkingDir: root,
  entryPoints: ["scripts/emit-sites.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile,
  packages: "external",
});

const code = await new Promise((resolve, reject) => {
  const child = spawn(process.execPath, [outfile], { cwd: root, stdio: "inherit" });
  child.on("error", reject);
  child.on("exit", (status) => resolve(status ?? 1));
});
await rm(outfile, { force: true });
if (code !== 0) process.exit(code);
