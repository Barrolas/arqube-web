import { createReadStream, existsSync, statSync } from "node:fs";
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

function resolveInsideRoot(requestPath: string) {
  const relative = decodeURIComponent(requestPath).replace(/^\/+/, "");
  const resolved = path.resolve(ROOT, relative);
  const rootWithSep = ROOT.endsWith(path.sep) ? ROOT : `${ROOT}${path.sep}`;
  if (resolved !== ROOT && !resolved.startsWith(rootWithSep)) {
    return null;
  }
  return resolved;
}

function firstExistingFile(candidates: Array<string | null>) {
  for (const candidate of candidates) {
    if (candidate && existsSync(candidate) && statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function resolveRequest(urlPath: string) {
  let pathname = urlPath.split("?")[0] || "/";

  if (E2E_BASE_PATH) {
    if (pathname === E2E_BASE_PATH || pathname === `${E2E_BASE_PATH}/`) {
      pathname = "/";
    } else if (pathname.startsWith(`${E2E_BASE_PATH}/`)) {
      pathname = pathname.slice(E2E_BASE_PATH.length);
    } else {
      return { status: 404, file: path.join(ROOT, "404.html") };
    }
  }

  if (pathname.endsWith("/")) {
    pathname = `${pathname}index.html`;
  }

  const candidate = resolveInsideRoot(pathname);
  const file = firstExistingFile([
    candidate,
    candidate ? path.join(candidate, "index.html") : null,
    candidate ? `${candidate}.html` : null,
  ]);

  if (file) {
    return { status: 200, file };
  }

  return { status: 404, file: path.join(ROOT, "404.html") };
}

export function startStaticServer(): Promise<Server> {
  if (!existsSync(path.join(ROOT, "index.html"))) {
    throw new Error(
      "No está el export estático en out/. Corre GITHUB_PAGES=true npm run build.",
    );
  }

  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const { status, file } = resolveRequest(req.url ?? "/");
      if (!existsSync(file)) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end("No encontrado");
        return;
      }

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
