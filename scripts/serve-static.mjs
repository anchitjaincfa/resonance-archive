import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "out");
const port = Number(process.argv[3] ?? 3000);
const mime = { ".css": "text/css; charset=utf-8", ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml" };

function artifactPath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const safe = normalize(decoded).replace(/^(?:\.\.(?:\/|\\|$))+/, "").replace(/^[/\\]+/, "");
  const candidates = safe
    ? [join(root, safe), join(root, `${safe}.html`), join(root, safe, "index.html")]
    : [join(root, "index.html")];
  return candidates.find(path => existsSync(path) && statSync(path).isFile());
}

createServer((request, response) => {
  const path = artifactPath(request.url ?? "/");
  if (!path) { response.writeHead(404, { "content-type": "text/plain; charset=utf-8" }); response.end("Not found"); return; }
  response.writeHead(200, { "content-type": mime[extname(path)] ?? "application/octet-stream" });
  if (request.method === "HEAD") response.end();
  else createReadStream(path).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`Serving exported artifact at http://127.0.0.1:${port}`));
