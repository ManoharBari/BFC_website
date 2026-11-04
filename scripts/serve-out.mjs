import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = 3030;
const OUT_DIR = path.resolve("out");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split("?")[0];
  if (reqPath.endsWith("/")) reqPath += "index.html";
  let filePath = path.join(OUT_DIR, reqPath);

  if (fs.existsSync(filePath + ".html")) {
    filePath = filePath + ".html";
  } else if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    const indexPath = path.join(filePath, "index.html");
    if (fs.existsSync(indexPath)) {
      filePath = indexPath;
    }
  }

  if (!fs.existsSync(filePath)) {
    filePath = path.join(OUT_DIR, "404.html");
    res.statusCode = 404;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.end("Server Error");
      return;
    }
    res.setHeader("Content-Type", contentType);
    res.end(data);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server listening at http://127.0.0.1:${PORT}`);
});

