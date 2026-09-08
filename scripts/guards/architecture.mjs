import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const root = new URL("../../", import.meta.url).pathname;
const sourceRoot = join(root, "src");
const forbiddenNames = new Set(["route.ts", "route.tsx", "middleware.ts", "middleware.tsx"]);
const forbiddenRuntime = [/^[\t ]*["']use server["'];?/m, /\bfetch\s*\(/, /\b(?:XMLHttpRequest|WebSocket|EventSource)\b/];
const failures = [];

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) await visit(absolute);
    else if (forbiddenNames.has(entry.name)) failures.push(`${relative(root, absolute)}: server surface is forbidden`);
    else if ([".ts", ".tsx", ".js", ".jsx", ".mjs"].includes(extname(entry.name))) {
      const source = await readFile(absolute, "utf8");
      for (const pattern of forbiddenRuntime) if (pattern.test(source)) failures.push(`${relative(root, absolute)}: forbidden runtime pattern ${pattern}`);
    }
  }
}

await visit(sourceRoot);
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("Architecture guard passed: no server surfaces or cross-origin runtime primitives in src/.");
