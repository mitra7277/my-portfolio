import { createServer } from "node:http";
import { createGzip } from "node:zlib";
import fs from "node:fs";
import path from "node:path";
const dir = path.resolve(
  process.argv[2] === "private" ? "local-preview" : "commercial-dist",
);
const port =
  process.argv[2] === "private"
    ? Number(process.env.PREVIEW_PORT || 4289)
    : Number(process.env.PREVIEW_PORT || 4288);
createServer((req, res) => {
  let file = path.resolve(
    dir,
    "." + new URL(req.url, "http://localhost").pathname,
  );
  if (!file.startsWith(dir + path.sep) && file !== dir) {
    res.writeHead(403);
    res.end();
    return;
  }
  if (!path.extname(file)) file = path.join(file, "index.html");
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.statusCode = 404;
    file = path.join(dir, "404.html");
  }
  res.setHeader(
    "Content-Type",
    {
      ".js": "text/javascript",
      ".css": "text/css",
      ".html": "text/html",
      ".svg": "image/svg+xml",
      ".woff2": "font/woff2",
      ".pdf": "application/pdf",
      ".jpg": "image/jpeg",
      ".webp": "image/webp",
      ".xml": "application/xml",
    }[path.extname(file)] || "text/plain",
  );
  res.setHeader(
    "Content-Security-Policy",
    fs
      .readFileSync("netlify.toml", "utf8")
      .match(/Content-Security-Policy = "([^"]+)"/)[1],
  );
  if (
    /\bgzip\b/.test(req.headers["accept-encoding"] || "") &&
    /\.(html|js|css|xml|svg)$/.test(file)
  ) {
    res.setHeader("Content-Encoding", "gzip");
    res.setHeader("Vary", "Accept-Encoding");
    fs.createReadStream(file).pipe(createGzip()).pipe(res);
  } else fs.createReadStream(file).pipe(res);
}).listen(port, "127.0.0.1", () =>
  console.log("Serving at http://127.0.0.1:" + port),
);
