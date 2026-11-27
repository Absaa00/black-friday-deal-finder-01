// DealLens — tiny static file server for local testing only.
//
// Serves app/ at http://localhost:8080 (or --port <n>). Standard library
// only; never used by the entry itself, which runs from static files.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const appDir = resolve("app");
const portArg = process.argv.indexOf("--port");
const port = portArg >= 0 ? Number(process.argv[portArg + 1]) || 8080 : 8080;

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const server = createServer((req, res) => {
  const rawPath = decodeURIComponent((req.url ?? "/").split("?")[0]);
  const safePath = normalize(join(appDir, rawPath)).replace(/^(\.\.[\/\\])+/, "");
  const target = safePath.startsWith(appDir) ? safePath : appDir;
  const file = existsSync(target) && statSync(target).isDirectory()
    ? join(target, "index.html")
    : target;
  if (!existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found\n");
    return;
  }
  res.writeHead(200, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(res);
});

server.listen(port, () => {
  console.log(`DealLens serving app/ at http://localhost:${port}`);
});
