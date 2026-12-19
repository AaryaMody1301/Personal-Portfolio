const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { createGzip } = require("node:zlib");

const root = path.resolve(process.cwd());
const parentPid = process.ppid;
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".glb": "model/gltf-binary",
  ".hdr": "application/octet-stream",
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/vnd.microsoft.icon",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".vtt": "text/vtt; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

const server = http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(
      new URL(request.url, "http://127.0.0.1").pathname,
    );
  } catch {
    response.writeHead(400).end();
    return;
  }
  const legacyPaths = {
    "/projects/driftdoctor.html": "/projects/driftdoctor/",
    "/projects/stockpulse.html": "/projects/stockpulse/",
    "/projects/sales-forecasting.html": "/projects/sales-forecasting/",
    "/projects/sql-analytics.html": "/#work-sql-practice-project",
    "/projects/sql-practice/": "/#work-sql-practice-project",
  };
  if (Object.hasOwn(legacyPaths, pathname)) {
    const destination = new URL(legacyPaths[pathname], "http://127.0.0.1");
    destination.search = new URL(request.url, "http://127.0.0.1").search;
    response.writeHead(301, { Location: destination.pathname + destination.search + destination.hash }).end();
    return;
  }
  const relativePath =
    pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  let filePath = path.resolve(root, relativePath);

  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403).end();
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (!error && stats.isDirectory()) {
      if (!pathname.endsWith("/")) { response.writeHead(301, { Location: pathname + "/" + new URL(request.url, "http://127.0.0.1").search }).end(); return; }
      filePath = path.join(filePath, "index.html");
      try { stats = fs.statSync(filePath); } catch { response.writeHead(404).end(); return; }
    }
    if (error || !stats.isFile()) {
      response.writeHead(404).end();
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const video = extension === ".mp4";
    let streamOptions;
    const range = video && /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || "");
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, stats.size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), stats.size - 1) : stats.size - 1;
      if (!Number.isSafeInteger(start) || start > end) {
        response.writeHead(416, { "Content-Range": `bytes */${stats.size}` }).end();
        return;
      }
      streamOptions = { start, end };
    }
    const compressed =
      /\bgzip\b/.test(request.headers["accept-encoding"] || "") &&
      /\.(?:html|css|m?js|json|svg|txt|vtt|xml|ttf)$/i.test(filePath);
    response.writeHead(streamOptions ? 206 : 200, {
      "Content-Type": contentTypes[extension] || "application/octet-stream",
      "Cache-Control": "no-store",
      Vary: "Accept-Encoding",
      ...(video ? { "Accept-Ranges": "bytes" } : {}),
      ...(compressed ? { "Content-Encoding": "gzip" } : { "Content-Length": stats.size }),
      ...(streamOptions ? {
        "Content-Range": `bytes ${streamOptions.start}-${streamOptions.end}/${stats.size}`,
        "Content-Length": streamOptions.end - streamOptions.start + 1,
      } : {}),
    });
    if (request.method === "HEAD") { response.end(); return; }
    const file = fs
      .createReadStream(filePath, streamOptions)
      .on("error", () => response.destroy());
    if (compressed)
      file
        .pipe(createGzip().on("error", () => response.destroy()))
        .pipe(response);
    else file.pipe(response);
  });
});

const host = process.env.PORTFOLIO_HOST || "127.0.0.1";
const port = Number(process.env.PORTFOLIO_PORT || 4173);
server.listen(port, host, () => {
  console.log(`Static server listening at http://${host}:${server.address().port}`);
});

function shutdown() {
  server.closeAllConnections?.();
  server.closeIdleConnections?.();
  process.exit(0);
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
process.once("disconnect", shutdown);

// Playwright launches the server through a Windows shell that may not forward
// termination signals to the Node child. Exit when that parent shell disappears
// so local test runs never leave a listener behind.
const parentWatchdog = setInterval(() => {
  try {
    process.kill(parentPid, 0);
  } catch {
    clearInterval(parentWatchdog);
    shutdown();
  }
}, 1_000);
parentWatchdog.unref();
