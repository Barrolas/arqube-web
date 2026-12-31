import { createReadStream, existsSync, readdirSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { E2E_BASE_PATH, E2E_HOST, E2E_PORT } from "./paths.ts";

const ROOT = path.resolve("out");

const TYPES: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function toUrlPath(filePath: string) {
  const relative = path.relative(ROOT, filePath).split(path.sep).join("/");
  return `/${relative}`;
}

function indexFiles(directory: string, files: Map<string, string>) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      indexFiles(fullPath, files);
      continue;
    }
    if (!entry.isFile()) {
      continue;
    }

    const urlPath = toUrlPath(fullPath);
    files.set(urlPath, fullPath);

    if (urlPath.endsWith("/index.html")) {
      const directoryPath = urlPath.slice(0, -"index.html".length);
      files.set(directoryPath, fullPath);
      const withoutSlash = directoryPath.slice(0, -1) || "/";
      files.set(withoutSlash, fullPath);
    } else if (urlPath.endsWith(".html")) {
      files.set(urlPath.slice(0, -".html".length), fullPath);
    }
  }
}

function stripBasePath(pathname: string) {
  if (!E2E_BASE_PATH) {
    return pathname;
  }
  if (pathname === E2E_BASE_PATH || pathname === `${E2E_BASE_PATH}/`) {
    return "/";
  }
  if (pathname.startsWith(`${E2E_BASE_PATH}/`)) {
    return pathname.slice(E2E_BASE_PATH.length);
  }
  return null;
}

export function startStaticServer(): Promise<Server> {
  if (!existsSync(path.join(ROOT, "index.html"))) {
    throw new Error(
      "No está el export estático en out/. Corre GITHUB_PAGES=true npm run build.",
    );
  }

  const files = new Map<string, string>();
  indexFiles(ROOT, files);
  const notFound = files.get("/404.html");

  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const rawPath = (req.url ?? "/").split("?")[0] || "/";
      let pathname = rawPath;
      try {
        pathname = decodeURIComponent(rawPath);
      } catch {
        pathname = rawPath;
      }

      const stripped = stripBasePath(pathname);
      const file =
        (stripped && (files.get(stripped) || files.get(`${stripped}/`))) ||
        notFound;

      if (!file || !statSync(file).isFile()) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end("No encontrado");
        return;
      }

      const matched =
        Boolean(stripped) &&
        Boolean(files.get(stripped ?? "") || files.get(`${stripped}/`));
      const status = matched ? 200 : 404;
      const ext = path.extname(file);
      res.writeHead(status, {
        "content-type": TYPES[ext] ?? "application/octet-stream",
      });
      createReadStream(file).pipe(res);
    });

    server.once("error", reject);
    server.listen(E2E_PORT, E2E_HOST, () => {
      console.log(`listo http://${E2E_HOST}:${E2E_PORT}${E2E_BASE_PATH}/`);
      resolve(server);
    });
  });
}

const entry = process.argv[1] ? path.resolve(process.argv[1]) : "";
if (entry === fileURLToPath(import.meta.url)) {
  startStaticServer().catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
}
