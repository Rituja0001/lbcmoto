export function slugifyGroup(str) {
  return String(str || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function navigateToPath(path) {
  if (typeof window === "undefined") return;
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (window.location.pathname + window.location.search !== clean || window.location.hash) {
    window.history.pushState({}, "", clean);
  }
  window.dispatchEvent(new PopStateEvent("popstate"));
}
