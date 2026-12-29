import { StrictMode, type ComponentType } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

function redirectLegacyLink() {
  const { hash, search } = window.location;
  if (hash === "#art" || hash === "#timeline") {
    location.replace(`/${hash.slice(1)}/${search}`);
    return true;
  }
  if (hash === "#projects") history.replaceState(null, "", "/" + search);
  return false;
}

export function mount(Page: ComponentType) {
  if (location.pathname === "/" || location.pathname === "/index.html") {
    if (redirectLegacyLink()) return;
    window.addEventListener("hashchange", redirectLegacyLink);
  }
  const root = document.getElementById("root")!;
  const app = <StrictMode><Page/></StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
