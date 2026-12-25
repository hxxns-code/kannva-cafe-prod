#!/usr/bin/env node
// Tiny zero-dependency static preview server for the exported `out/` folder.
// Usage: npm run preview   (or: PORT=8080 node scripts/serve.mjs)
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../out", import.meta.url)));
const port = Number(process.env.PORT || 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".map": "application/json; charset=utf-8",
};

function safePath(decodedPath) {
  // Callers pass a path that was already decoded once from the request URL.
  const candidate = resolve(join(root, normalize(decodedPath)));
  if (candidate !== root && !candidate.startsWith(root + sep)) return null;
  return candidate;
}

function sendFile(res, file, status = 200) {
  const ext = extname(file).toLowerCase();
  const headers = { "Content-Type": TYPES[ext] || "application/octet-stream" };
  if (file.includes(`${sep}_next${sep}static${sep}`)) {
    headers["Cache-Control"] = "public, max-age=31536000, immutable";
  }
  res.writeHead(status, headers);
  if (res.req.method === "HEAD") return res.end();
  createReadStream(file).pipe(res);
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    return res.end();
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400);
    return res.end("Bad request");
  }

  if (!pathname.endsWith("/")) {
    const asDir = safePath(pathname);
    const directFile = safePath(pathname);
    // Real files (assets, .txt payloads, robots.txt, sitemap.xml) are served as-is.
    if (directFile && existsSync(directFile) && statSync(directFile).isFile()) {
      return sendFile(res, directFile);
    }
    // Extension-less paths are directories (trailingSlash: true) -> redirect to add the slash.
    if (asDir && existsSync(join(asDir, "index.html"))) {
      res.writeHead(308, { Location: `${pathname}/${new URL(req.url, "http://localhost").search}` });
      return res.end();
    }
  }

  const target = safePath(pathname);
  if (!target) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  if (pathname.endsWith("/")) {
    const index = join(target, "index.html");
    if (existsSync(index)) return sendFile(res, index);
    // Pretty 404 for unknown paths, matching Next.js static export.
    const notFound = join(root, "404.html");
    if (existsSync(notFound)) return sendFile(res, notFound, 404);
    res.writeHead(404);
    return res.end("Not found");
  }

  if (existsSync(target) && statSync(target).isFile()) return sendFile(res, target);
  if (existsSync(target) && statSync(target).isDirectory()) {
    const index = join(target, "index.html");
    if (existsSync(index)) return sendFile(res, index);
  }

  const notFound = join(root, "404.html");
  if (existsSync(notFound)) return sendFile(res, notFound, 404);
  res.writeHead(404);
  res.end("Not found");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Static preview: http://127.0.0.1:${port}  (serving ${root})`);
});
