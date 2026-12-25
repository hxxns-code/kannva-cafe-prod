#!/usr/bin/env node
// Next.js 16.5.3 static export bug workaround for Windows.
//
// The export step builds the per-segment RSC prefetch filenames from
// `path.relative(...)`, which uses backslashes on Windows. The `replace(/\//g, '.')`
// in Next's filename conversion only replaces forward slashes, so the generated
// "filename" contains `\` and the export writes a nested directory tree:
//
//   out/de/menu/__next.!KGRlKQ/de/menu/__PAGE__.txt
//
// The client router requests the flattened form instead:
//
//   out/de/menu/__next.!KGRlKQ.de.menu.__PAGE__.txt
//
// This script flattens any `__next.*` directories into that expected filename.
// On POSIX the export already writes flat files and this script does nothing.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const out = resolve(fileURLToPath(new URL("../out", import.meta.url)));
if (!existsSync(out)) process.exit(0);

let moved = 0;

function collectFiles(dir, rel, files) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) collectFiles(full, [...rel, entry.name], files);
    else files.push({ src: full, rel: [...rel, entry.name] });
  }
}

function flatten(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);

    if (entry.name.startsWith("__next.")) {
      const files = [];
      collectFiles(full, [], files);
      for (const file of files) {
        const target = join(dir, [entry.name, ...file.rel].join("."));
        if (existsSync(target)) rmSync(target, { force: true });
        renameSync(file.src, target);
        moved++;
      }
      rmSync(full, { recursive: true, force: true });
    } else {
      flatten(full);
    }
  }
}

flatten(out);
if (moved > 0) {
  console.log(`fix-export: flattened ${moved} RSC segment payload file(s)`);
}

// Next.js applies `basePath` to markup, scripts and Next assets, but not to
// root-relative url('/fonts/...') references inside CSS. Rewrite those in the
// exported stylesheets so sub-path hosting (GitHub Pages project sites) finds
// the self-hosted fonts.
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const basePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

if (basePath) {
  let rewritten = 0;
  function rewriteCss(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        rewriteCss(full);
      } else if (entry.name.endsWith(".css")) {
        const css = readFileSync(full, "utf8");
        const next = css.replace(/url\((['"]?)\/fonts\//g, `url($1${basePath}/fonts/`);
        if (next !== css) {
          writeFileSync(full, next, "utf8");
          rewritten++;
        }
      }
    }
  }
  rewriteCss(out);
  if (rewritten > 0) {
    console.log(`fix-export: prefixed font URLs in ${rewritten} stylesheet(s) with ${basePath}`);
  }
}
