export const HOME_INTRO_HREF = "/";
export const HOME_MENU_HREF = "/?vista=menu";
export const HOME_VIEW_STORAGE_KEY = "arqube-home-view";

export function withBasePath(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!base) return path;
  if (path === "/") return `${base}/`;
  if (path.startsWith("/?")) return `${base}/${path.slice(1)}`;
  return `${base}${path}`;
}

export type HomeView = "intro" | "menu";

export function rememberMenuReturn() {
  try {
    sessionStorage.setItem(HOME_VIEW_STORAGE_KEY, "menu");
  } catch {
    /* private mode */
  }
}

export function clearMenuReturn() {
  try {
    sessionStorage.removeItem(HOME_VIEW_STORAGE_KEY);
  } catch {
    /* private mode */
  }
}

export function shouldRestoreMenuFromHistory() {
  try {
    if (sessionStorage.getItem(HOME_VIEW_STORAGE_KEY) !== "menu") {
      return false;
    }
    const entry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    return entry?.type === "back_forward";
  } catch {
    return false;
  }
}
