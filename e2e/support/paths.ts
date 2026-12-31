export const E2E_HOST = process.env.E2E_HOST ?? "127.0.0.1";
export const E2E_PORT = Number(process.env.E2E_PORT ?? 4173);
export const E2E_BASE_PATH = process.env.E2E_BASE_PATH ?? "/arqube-web";

export function e2eOrigin() {
  return `http://${E2E_HOST}:${E2E_PORT}`;
}

export function e2eBaseUrl() {
  return process.env.E2E_BASE_URL ?? `${e2eOrigin()}${E2E_BASE_PATH}/`;
}

export function e2eUrl(pathname = "/") {
  const base = e2eBaseUrl();
  if (!pathname || pathname === "/") {
    return base;
  }
  if (pathname.startsWith("/?")) {
    return `${base}${pathname.slice(1)}`;
  }
  const suffix = pathname.replace(/^\//, "");
  return `${base}${suffix}`;
}
