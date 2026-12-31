import type { Artwork, Category } from "./artworks.ts";

export function artworkOrigin(value?: string) {
  if (!value?.trim()) return "";
  const url = new URL(value);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("VITE_ARTWORK_ORIGIN must be a public HTTPS origin without credentials or a path.");
  }
  return url.origin;
}


const remoteFolders: Record<Category, string> = {
  oil: "traditional/oil",
  sketches: "traditional/sketches",
  lithographs: "traditional/lithography",
  digital: "digital/original",
  studies: "digital/studies",
  fanart: "digital/fanart",
};

export function artworkPath(origin: string, work: Artwork, file = work.file) {
  if (!file || file === "." || file === ".." || /[/\\]/.test(file)) {
    throw new Error("Expected an artwork filename without a directory.");
  }
  const name = encodeURIComponent(file);
  if (!origin) return `/artwork/${work.category}/${name}`;
  const folder = file === work.thumbnail && file !== work.file ? "thumbnails" : remoteFolders[work.category];
  return `${origin}/${folder}/${name}`;
}
