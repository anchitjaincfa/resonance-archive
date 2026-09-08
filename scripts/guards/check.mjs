#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { extname } from "node:path";
import { spawnSync } from "node:child_process";

const REQUIRED_SCRIPTS=["typecheck","lint","test:unit","build","test:e2e","test:axe","test:browser-goldens"];
const PLANNED_ROUTES=["/","/discover","/instruments/[id]","/instruments/[id]/provenance","/verify","/lab/tuning","/submit","/library","/studio","/model","/rights","/pricing","/roadmap","/about","/collaborators","/manifest","/prototype-manifest.json"];
const BINARY=new Set([".7z",".aac",".aif",".aiff",".avi",".bin",".bmp",".bz2",".class",".dmg",".doc",".docx",".eot",".exe",".flac",".gif",".gz",".ico",".jar",".jpeg",".jpg",".m4a",".mov",".mp3",".mp4",".ogg",".otf",".pdf",".png",".psd",".rar",".so",".tar",".tif",".tiff",".ttf",".wav",".webm",".webp",".woff",".woff2",".xls",".xlsx",".zip"]);
const CODE=/\.[cm]?[jt]sx?$/,RUNTIME=/^(?:app|src|components|lib|workers)\//,TEST=/(?:^|\/)(?:__tests__|tests?|e2e)\/|\.(?:spec|test)\.[cm]?[jt]sx?$/,SERVER=/(?:^|\/)(?:middleware|route)\.[cm]?[jt]sx?$/;
const SYN=/\bSYN-[A-Za-z0-9_-]+\b/g,VALID_SYN=/^SYN-[A-Z]{3}-\d{4}$/;
const text=value=>Buffer.isBuffer(value)?value.toString("utf8"):String(value);

function parseJson(files,path,errors){
  try{return JSON.parse(text(files.get(path)))}catch(error){errors.push(`${path}: invalid JSON (${error.message})`);return null}
}
function pageRoute(path){
  const match=path.match(/^(?:src\/)?app\/(.*\/)?page\.[cm]?[jt]sx?$/);
  if(!match)return null;
  const parts=(match[1]||"").split("/").filter(Boolean).filter(part=>!/^\(.*\)$/.test(part)&&!part.startsWith("@"));
  return `/${parts.join("/")}`.replace(/\/$/,"")||"/";
}
function routePattern(template){
  const escaped=template.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\\\[\.\.\.[^\]]+\\\]/g,".+").replace(/\\\[[^\]]+\\\]/g,"[^/]+");
  return new RegExp(`^${escaped}$`);
}
const matches=(template,route)=>routePattern(template).test(route);
function contentRoutes(files,errors){
  if(!files.has("src/content/routes.ts")){errors.push("src/content/routes.ts: canonical product route inventory is required");return []}
  const source=text(files.get("src/content/routes.ts"));
  const body=source.match(/productRoutes\s*=\s*\[([\s\S]*?)\]\s*as const/)?.[1];
  if(!body){errors.push("src/content/routes.ts: productRoutes must be a literal const array");return []}
  return [...body.matchAll(/["'](\/[^"']*)["']/g)].map(match=>match[1]);
}
function declaredRoutes(manifest,errors){
  if(!manifest||!Array.isArray(manifest.routes)){errors.push("public/prototype-manifest.json: routes must be an array");return []}
  return manifest.routes.flatMap((entry,index)=>{
    if(!entry||typeof entry!=="object"||Array.isArray(entry)){errors.push(`public/prototype-manifest.json: routes[${index}] must be an object`);return []}
    const {path,status,detail}=entry;
    if(typeof path!=="string"||!path.startsWith("/")){errors.push(`public/prototype-manifest.json: routes[${index}] needs an absolute path`);return []}
    if(!["built","scaffold","deferred"].includes(status)){errors.push(`public/prototype-manifest.json: ${path} needs status built, scaffold, or deferred`);return []}
    if(typeof detail!=="string"||!detail.trim())errors.push(`public/prototype-manifest.json: ${path} needs truthful detail`);
    if(status==="scaffold"&&!/scaffold/i.test(detail||""))errors.push(`public/prototype-manifest.json: scaffold route ${path} must say scaffold in detail`);
    if(status==="deferred"&&!/(?:defer|not built)/i.test(detail||""))errors.push(`public/prototype-manifest.json: deferred route ${path} must say deferred or not built in detail`);
    return [{path,status,detail}];
  });
}

export function evaluate(files){
  const errors=[],paths=[...files.keys()].sort();
  for(const path of paths){
    const raw=files.get(path),source=text(raw);
    if(BINARY.has(extname(path).toLowerCase())||(Buffer.isBuffer(raw)&&raw.includes(0)))errors.push(`${path}: authored binary artifacts are prohibited`);
    if(SERVER.test(path))errors.push(`${path}: server routes and middleware are prohibited`);
    if(CODE.test(path)&&/(^|\n)\s*["']use server["'];?/.test(source))errors.push(`${path}: server actions are prohibited`);
    if(CODE.test(path)&&RUNTIME.test(path)&&!TEST.test(path)){
      const forbidden=[[/\bfetch\s*\(/,"fetch"],[/\b(?:XMLHttpRequest|WebSocket|EventSource)\b/,"browser networking"],[/\bnavigator\.sendBeacon\b/,"sendBeacon"],[/\baxios\b|from\s+["'](?:node:)?https?["']|require\(["'](?:node:)?https?["']\)/,"HTTP client"],[/from\s+["']next\/headers["']|require\(["']next\/headers["']\)/,"next/headers"],[/\b(?:new Date\s*\(|Date\.now\s*\()/,"render-time clock"]];
      for(const [pattern,label] of forbidden)if(pattern.test(source))errors.push(`${path}: prohibited static-runtime dependency (${label})`);
      if(/href\s*=\s*(?:{?[`"'])\/instruments\/SYN-/.test(source))errors.push(`${path}: instrument links must use the validated specimen slug, not a synthetic ID`);
    }
    if(/\.(?:json|[cm]?[jt]sx?)$/.test(path)&&!path.startsWith("scripts/")&&!TEST.test(path)){
      const lines=source.split(/\r?\n/);
      for(let i=0;i<lines.length;i++)for(const match of lines[i].matchAll(SYN)){
        const id=match[0];
        if(!VALID_SYN.test(id))errors.push(`${path}:${i+1}: malformed synthetic identifier "${id}"`);
        else if(!/(?:synthetic|fabricated|SyntheticDisclosure)/i.test(lines.slice(Math.max(0,i-6),Math.min(lines.length,i+7)).join("\n")))errors.push(`${path}:${i+1}: ${id} lacks an adjacent synthetic disclosure`);
      }
    }
  }

  if(files.has("package.json")){
    const pkg=parseJson(files,"package.json",errors);
    if(!files.has("package-lock.json")&&!files.has("npm-shrinkwrap.json"))errors.push("package.json: a committed npm lockfile is required");
    for(const script of REQUIRED_SCRIPTS)if(!pkg?.scripts?.[script]||typeof pkg.scripts[script]!=="string")errors.push(`package.json: missing required script "${script}"`);
    const usesNext=Boolean(pkg?.dependencies?.next||pkg?.devDependencies?.next||paths.some(path=>/^(?:src\/)?app\//.test(path)));
    if(usesNext){
      const config=["next.config.mjs","next.config.js","next.config.ts"].find(path=>files.has(path));
      if(!config)errors.push('Next.js application requires next.config with output: "export"');
      else if(!/\boutput\s*:\s*["']export["']/.test(text(files.get(config))))errors.push(`${config}: static output requires output: "export"`);
      if(!files.has("next-env.d.ts"))errors.push("next-env.d.ts: tracked Next.js type declarations are required");
    }
    if(pkg?.devDependencies?.tailwindcss&&!/^\s*@import\s+["']tailwindcss["'];/m.test(text(files.get("src/app/globals.css")||"")))errors.push('src/app/globals.css: Tailwind v4 requires @import "tailwindcss"');
  }

  if(files.has("public/prototype-manifest.json")){
    const declared=declaredRoutes(parseJson(files,"public/prototype-manifest.json",errors),errors);
    const seen=new Set();
    for(const route of declared){if(seen.has(route.path))errors.push(`public/prototype-manifest.json: duplicate route ${route.path}`);seen.add(route.path)}
    for(const planned of PLANNED_ROUTES)if(!declared.some(route=>route.path===planned))errors.push(`public/prototype-manifest.json: missing planned route ${planned}`);
    const pages=paths.map(pageRoute).filter(Boolean);
    const inventory=contentRoutes(files,errors);
    for(const page of pages){
      const declaredRoute=declared.find(route=>route.path===page);
      if(!declaredRoute)errors.push(`public/prototype-manifest.json: app page ${page} is undeclared`);
      else if(declaredRoute.status==="deferred")errors.push(`public/prototype-manifest.json: implemented route ${page} cannot be deferred`);
      if(!inventory.some(route=>matches(page,route)))errors.push(`src/content/routes.ts: app page ${page} has no exported product route`);
    }
    for(const route of inventory){
      if(!pages.some(page=>matches(page,route)))errors.push(`src/content/routes.ts: ${route} has no App Router page`);
      if(!declared.some(item=>matches(item.path,route)&&item.status!=="deferred"))errors.push(`public/prototype-manifest.json: product route ${route} is not active`);
    }
    for(const route of declared.filter(item=>item.status!=="deferred")){
      if(route.path==="/prototype-manifest.json")continue;
      if(!pages.some(page=>page===route.path))errors.push(`public/prototype-manifest.json: ${route.status} route ${route.path} has no page`);
    }
    if(files.has("src/domain/fixtures.ts")&&!/import\s+manifestJson\s+from\s+["']\.\.\/\.\.\/public\/prototype-manifest\.json["']/.test(text(files.get("src/domain/fixtures.ts"))))errors.push("src/domain/fixtures.ts: public manifest must be the single source");
  }
  return [...new Set(errors)];
}

function tracked(){
  const result=spawnSync("git",["ls-files","-z"],{encoding:"buffer"});
  if(result.status!==0)throw new Error(`git ls-files failed: ${result.stderr.toString("utf8")}`);
  return new Map(result.stdout.toString("utf8").split("\0").filter(Boolean).map(path=>[path,readFileSync(path)]));
}
function trip(name,fixture,fragment){
  const errors=evaluate(new Map(Object.entries(fixture)));
  if(!errors.some(error=>error.includes(fragment)))throw new Error(`${name} tripwire did not fire; got: ${errors.join(" | ")||"no errors"}`);
}
function selfTest(){
  const pkg=JSON.stringify({scripts:Object.fromEntries(REQUIRED_SCRIPTS.map(name=>[name,"true"])),dependencies:{next:"0.0.0"},devDependencies:{tailwindcss:"0.0.0"}});
  const routes=PLANNED_ROUTES.map(path=>({path,status:path==="/"||path==="/prototype-manifest.json"?"built":"deferred",detail:path==="/"?"Built home.":path==="/prototype-manifest.json"?"Built manifest.":"Deferred; not built."}));
  const good={"package.json":pkg,"package-lock.json":"{}","next-env.d.ts":"/// <reference types=\"next\" />","next.config.mjs":'export default { output: "export" };',"src/app/globals.css":'@import "tailwindcss";',"src/app/page.tsx":"export default function Page(){return <main>Home</main>}","src/content/routes.ts":'export const productRoutes = ["/"] as const;',"src/domain/fixtures.ts":'import manifestJson from "../../public/prototype-manifest.json";',"public/prototype-manifest.json":JSON.stringify({routes})};
  const valid=evaluate(new Map(Object.entries(good)));if(valid.length)throw new Error(`valid fixture failed: ${valid.join(" | ")}`);
  trip("binary",{"public/demo.wav":"RIFF"},"authored binary");
  trip("server route",{"src/app/api/route.ts":"export {}"},"server routes");
  trip("server action",{"src/actions.ts":'"use server";'},"server actions");
  trip("network",{"src/lib/client.ts":'fetch("https://example.com")'},"fetch");
  trip("next headers",{"src/app/page.tsx":'import { headers } from "next/headers";'},"next/headers");
  trip("synthetic ID",{"src/data.ts":'const id="SYN-bad-2"; // synthetic'},"malformed synthetic");
  trip("disclosure",{"src/data.ts":'const id="SYN-ABC-0001";'},"adjacent synthetic");
  trip("required scripts",{"package.json":"{}","package-lock.json":"{}"},"missing required script");
  const noLock={...good};delete noLock["package-lock.json"];trip("lockfile",noLock,"committed npm lockfile");
  trip("static export",{...good,"next.config.mjs":"export default {};"},"static output");
  const missing={...good};const missingManifest=JSON.parse(missing["public/prototype-manifest.json"]);missingManifest.routes=missingManifest.routes.filter(route=>route.path!=="/discover");missing["public/prototype-manifest.json"]=JSON.stringify(missingManifest);trip("planned route",missing,"missing planned route /discover");
  const builtNoPage={...good};const builtManifest=JSON.parse(builtNoPage["public/prototype-manifest.json"]);builtManifest.routes.find(route=>route.path==="/discover").status="built";builtManifest.routes.find(route=>route.path==="/discover").detail="Built discover.";builtNoPage["public/prototype-manifest.json"]=JSON.stringify(builtManifest);trip("built without page",builtNoPage,"built route /discover has no page");
  trip("route inventory",{...good,"src/app/discover/page.tsx":"export default function Page(){return null}"},"has no exported product route");
  trip("manifest single source",{...good,"src/domain/fixtures.ts":"export const prototypeManifest = {};"},"public manifest must be the single source");
  trip("Tailwind import",{...good,"src/app/globals.css":":root {}"},"Tailwind v4 requires");
  trip("instrument ID href",{"src/app/page.tsx":'<a href="/instruments/SYN-ABC-0001">Synthetic specimen</a>'},"validated specimen slug");
  console.log("Guard tripwires passed.");
}
if(process.argv.includes("--self-test")){try{selfTest()}catch(error){console.error(`::error title=guard-tripwire::${error.message}`);process.exitCode=1}}
else{try{const files=tracked(),errors=evaluate(files);if(errors.length){for(const error of errors)console.error(`::error title=repository-policy::${error}`);process.exitCode=1}else console.log(files.has("package.json")?"Repository policy passed.":"Repository policy passed (documentation-only scaffold).")}catch(error){console.error(`::error title=repository-policy::${error.message}`);process.exitCode=1}}
