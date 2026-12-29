import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteRoot = path.join(repoRoot, "app", "dist");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 5173);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".webmanifest": "application/manifest+json",
  ".wav": "audio/wav"
};

if (!fs.existsSync(path.join(siteRoot, "index.html"))) {
  console.error("The recovered renderer is missing: app/dist/index.html");
  process.exit(1);
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    return res.end("Method Not Allowed");
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url || "/", "http://localhost").pathname);
  } catch {
    res.writeHead(400);
    return res.end("Bad Request");
  }

  const relativePath = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  let target = path.resolve(siteRoot, relativePath || "index.html");
  if (target !== siteRoot && !target.startsWith(siteRoot + path.sep)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  try {
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, "index.html");
    }
    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
      // The compiled renderer is a client-routed SPA; unknown routes use its shell.
      target = path.join(siteRoot, "index.html");
    }
    const ext = path.extname(target).toLowerCase();
    const headers = {
      "Content-Type": mime[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": path.basename(target) === "index.html" || path.basename(target) === "runtime-config.js"
        ? "no-store"
        : "public, max-age=300"
    };
    res.writeHead(200, headers);
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(target).pipe(res);
  } catch (error) {
    console.error("Request failed:", error);
    if (!res.headersSent) res.writeHead(500);
    res.end("Internal Server Error");
  }
});

server.listen(port, host, () => {
  console.log("Institutional EA local preview is ready.");
  console.log(`Open http://${host === "0.0.0.0" ? "localhost" : host}:${port}`);
  console.log("Serving the recovered renderer from app/dist");
  console.log("Press Ctrl+C to stop.");
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Set PORT to another port and retry.`);
  } else {
    console.error(error);
  }
  process.exit(1);
});
