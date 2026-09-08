#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { extname } from "node:path";
import { spawnSync } from "node:child_process";

const SCRIPTS = ["typecheck","lint","test:unit","build","test:e2e","test:axe"];
const ROUTES = ["/","/discover","/instruments/[id]","/instruments/[id]/provenance","/verify","/lab/tuning","/submit","/library","/studio","/model","/rights","/pricing","/roadmap","/about","/collaborators","/manifest","/prototype-manifest.json"];
const BINARY = new Set([".7z",".aac",".aif",".aiff",".avi",".bin",".bmp",".bz2",".class",".dmg",".doc",".docx",".eot",".exe",".flac",".gif",".gz",".ico",".jar",".jpeg",".jpg",".m4a",".mov",".mp3",".mp4",".ogg",".otf",".pdf",".png",".psd",".rar",".so",".tar",".tif",".tiff",".ttf",".wav",".webm",".webp",".woff",".woff2",".xls",".xlsx",".zip"]);
const CODE = /\.[cm]?[jt]sx?$/;
const RUNTIME = /^(?:app|src|components|lib|workers)\//;
const TEST = /(?:^|\/)(?:__tests__|tests?|e2e)\/|\.(?:spec|test)\.[cm]?[jt]sx?$/;
const SERVER = /(?:^|\/)(?:middleware|route)\.[cm]?[jt]sx?$/;
const SYN = /\bSYN-[A-Za-z0-9_-]+\b/g;
const VALID_SYN = /^SYN-[A-Z]{3}-\d{4}$/;
const asText = value => Buffer.isBuffer(value) ? value.toString("utf8") : String(value);

function json(files,path,errors) {
  try { return JSON.parse(asText(files.get(path))); }
  catch (error) { errors.push(`${path}: invalid JSON (${error.message})`); return null; }
}
function pageRoute(path) {
  const match=path.match(/^(?:src\/)?app\/(.*\/)?page\.[cm]?[jt]sx?$/);
  if (!match) return null;
  const parts=(match[1]||"").split("/").filter(Boolean).filter(p=>!/^\(.*\)$/.test(p)&&!p.startsWith("@"));
  return `/${parts.join("/")}`.replace(/\/$/,"")||"/";
}
function sameRoute(a,b) {
  const pattern=a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\\\[\.\.\.[^\]]+\\\]/g,".+").replace(/\\\[[^\]]+\\\]/g,"[^/]+");
  return new RegExp(`^${pattern}$`).test(b);
}
function declaredRoutes(manifest,errors) {
  if (!manifest||!Array.isArray(manifest.routes)) {
    errors.push("public/prototype-manifest.json: routes must be an array"); return [];
  }
  return manifest.routes.flatMap((entry,index)=>{
    if (!entry||typeof entry!=="object"||Array.isArray(entry)) {
      errors.push(`public/prototype-manifest.json: routes[${index}] must be an object`); return [];
    }
    const path=entry.path??entry.route;
    const status=entry.status??(typeof entry.built==="boolean"?(entry.built?"built":"deferred"):null);
    if (typeof path!=="string"||!path.startsWith("/")) {
      errors.push(`public/prototype-manifest.json: routes[${index}] needs an absolute path`); return [];
    }
    if (!["built","deferred"].includes(status)) {
      errors.push(`public/prototype-manifest.json: ${path} needs status "built" or "deferred"`); return [];
    }
    return [{path,status}];
  });
}

export function evaluate(files) {
  const errors=[], paths=[...files.keys()].sort();
  for (const path of paths) {
    const raw=files.get(path), text=asText(raw);
    if (BINARY.has(extname(path).toLowerCase())||(Buffer.isBuffer(raw)&&raw.includes(0))) errors.push(`${path}: authored binary artifacts are prohibited`);
    if (SERVER.test(path)) errors.push(`${path}: server routes and middleware are prohibited`);
    if (CODE.test(path)&&/(^|\n)\s*["']use server["'];?/.test(text)) errors.push(`${path}: server actions are prohibited`);
    if (CODE.test(path)&&RUNTIME.test(path)&&!TEST.test(path)) {
      const patterns=[[/\bfetch\s*\(/,"fetch"],[/\b(?:XMLHttpRequest|WebSocket|EventSource)\b/,"browser networking"],[/\bnavigator\.sendBeacon\b/,"sendBeacon"],[/\baxios\b|from\s+["'](?:node:)?https?["']|require\(["'](?:node:)?https?["']\)/,"HTTP client"]];
      for (const [pattern,label] of patterns) if (pattern.test(text)) errors.push(`${path}: external runtime networking is prohibited (${label})`);
      if (/from\s+["']next\/headers["']|require\(["']next\/headers["']\)/.test(text)) errors.push(`${path}: request-bound Next.js APIs are incompatible with static output`);
    }
    if (/\.(?:json|[cm]?[jt]sx?)$/.test(path)&&!path.startsWith("scripts/")&&!TEST.test(path)) {
      const lines=text.split(/\r?\n/);
      for (let i=0;i<lines.length;i++) for (const match of lines[i].matchAll(SYN)) {
        const id=match[0];
        if (!VALID_SYN.test(id)) errors.push(`${path}:${i+1}: malformed synthetic identifier "${id}"`);
        else {
          const context=lines.slice(Math.max(0,i-6),Math.min(lines.length,i+7)).join("\n");
          if (!/(?:synthetic|fabricated|SyntheticDisclosure)/i.test(context)) errors.push(`${path}:${i+1}: ${id} lacks an adjacent synthetic disclosure`);
        }
      }
    }
  }

  if (files.has("package.json")) {
    const pkg=json(files,"package.json",errors);
    if (!files.has("package-lock.json")&&!files.has("npm-shrinkwrap.json")) errors.push("package.json: a committed npm lockfile is required");
    for (const script of SCRIPTS) if (!pkg?.scripts?.[script]||typeof pkg.scripts[script]!=="string") errors.push(`package.json: missing required script "${script}"`);
    const next=Boolean(pkg?.dependencies?.next||pkg?.devDependencies?.next||paths.some(p=>/^(?:src\/)?app\//.test(p)));
    if (next) {
      const config=["next.config.mjs","next.config.js","next.config.ts"].find(p=>files.has(p));
      if (!config) errors.push('Next.js application requires next.config with output: "export"');
      else if (!/\boutput\s*:\s*["']export["']/.test(asText(files.get(config)))) errors.push(`${config}: static output requires output: "export"`);
    }
  }

  const manifestPath="public/prototype-manifest.json";
  if (files.has(manifestPath)) {
    const declared=declaredRoutes(json(files,manifestPath,errors),errors);
    for (const expected of ROUTES) if (!declared.some(r=>r.path===expected)) errors.push(`${manifestPath}: missing planned route ${expected}`);
    const pages=paths.map(pageRoute).filter(Boolean), built=declared.filter(r=>r.status==="built").map(r=>r.path);
    for (const page of pages) if (!built.some(route=>sameRoute(page,route)||sameRoute(route,page))) errors.push(`${manifestPath}: implemented route ${page} is not marked built`);
    for (const route of built) if (route!==manifestPath.slice(6)&&!pages.some(page=>sameRoute(page,route)||sameRoute(route,page))) errors.push(`${manifestPath}: route ${route} is marked built but has no page`);
  }
  return [...new Set(errors)];
}

function tracked() {
  const result=spawnSync("git",["ls-files","-z"],{encoding:"buffer"});
  if (result.status!==0) throw new Error(`git ls-files failed: ${result.stderr.toString("utf8")}`);
  return new Map(result.stdout.toString("utf8").split("\0").filter(Boolean).map(path=>[path,readFileSync(path)]));
}
function trip(name,files,fragment) {
  const errors=evaluate(new Map(Object.entries(files)));
  if (!errors.some(error=>error.includes(fragment))) throw new Error(`${name} tripwire did not fire; got: ${errors.join(" | ")||"no errors"}`);
}
function selfTest() {
  const pkg=JSON.stringify({scripts:Object.fromEntries(SCRIPTS.map(name=>[name,"true"])),dependencies:{next:"0.0.0"}});
  const routes=ROUTES.map(path=>({path,status:["/","/prototype-manifest.json"].includes(path)?"built":"deferred"}));
  const good={"package.json":pkg,"package-lock.json":"{}","next.config.mjs":'export default { output: "export" };',"src/app/page.tsx":"export default function Page(){return <main>Home</main>}","public/prototype-manifest.json":JSON.stringify({routes})};
  const errors=evaluate(new Map(Object.entries(good)));
  if (errors.length) throw new Error(`valid fixture failed: ${errors.join(" | ")}`);
  trip("binary",{"public/demo.wav":"RIFF"},"authored binary");
  trip("route",{"src/app/api/route.ts":"export {}"},"server routes");
  trip("action",{"src/actions.ts":'"use server";'},"server actions");
  trip("network",{"src/lib/client.ts":'fetch("https://example.com")'},"runtime networking");
  trip("ID",{"src/data.ts":'const id="SYN-bad-2"; // synthetic'},"malformed synthetic");
  trip("disclosure",{"src/data.ts":'const id="SYN-ABC-0001";'},"adjacent synthetic");
  trip("scripts",{"package.json":"{}","package-lock.json":"{}"},"missing required script");
  trip("export",{"package.json":pkg,"package-lock.json":"{}","next.config.mjs":"export default {};"},"static output");
  trip("manifest",{...good,"src/app/discover/page.tsx":"export default function Page(){return null}"},"not marked built");
  console.log("Guard tripwires passed.");
}

if (process.argv.includes("--self-test")) {
  try { selfTest(); } catch (error) { console.error(`::error title=guard-tripwire::${error.message}`); process.exitCode=1; }
} else {
  try {
    const files=tracked(), errors=evaluate(files);
    if (errors.length) { for (const error of errors) console.error(`::error title=repository-policy::${error}`); process.exitCode=1; }
    else console.log(files.has("package.json")?"Repository policy passed.":"Repository policy passed (documentation-only scaffold; application contract inactive).");
  } catch (error) { console.error(`::error title=repository-policy::${error.message}`); process.exitCode=1; }
}
