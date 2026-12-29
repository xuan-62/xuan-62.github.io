export const categories = {
  oil: "Oil paintings",
  sketches: "Sketches",
  lithographs: "Lithographs",
  digital: "Original digital art",
  studies: "Digital photo studies",
  fanart: "Fan art",
} as const;

export type Category = keyof typeof categories;
export type Artwork = {
  file: string;
  thumbnail?: string;
  title: string;
  alt: string;
  year?: number;
  medium?: string;
  terms?: { label: string; url: string };
} & (
  | { category: Exclude<Category, "studies" | "fanart"> }
  | { category: "studies"; photo: { title: string; author: string; url: string; license: string; licenseUrl: string } }
  | { category: "fanart"; basedOn: string; credit: string }
);

export const artworks: Artwork[] = [];
