export const categories = {
  oil: "Oil paintings",
  sketches: "Sketches",
  lithographs: "Lithographs",
  digital: "Original digital art",
  studies: "Photo study",
  fanart: "Fan art",
} as const;

export type Category = keyof typeof categories;
export type Artwork = {
  file: string;
  thumbnail?: string;
  title: string;
  alt: string;
  concept?: string;
  year?: number;
  medium?: string;
  workType?: string;
  referenceNote?: string;
  duration?: string;
  terms?: { label: string; url: string };
} & (
  | { category: Exclude<Category, "studies" | "fanart"> }
  | { category: "studies"; photo: { title: string; author: string; url: string; license: string; licenseUrl: string } | null }
  | { category: "fanart"; basedOn: string; credit: string }
);

export const artworks: Artwork[] = [
  {
    category: "oil",
    file: "IMG_0039.jpg",
    title: "Life Study I",
    medium: "Oil",
    workType: "Classroom model study",
    duration: "2 days",
    alt: "A sitter in profile wearing glasses, with dark hair tied in a bun and a cream hood.",
  },
  {
    category: "oil",
    file: "IMG_0041.jpg",
    title: "Life Study II",
    medium: "Oil",
    workType: "Classroom model study",
    duration: "1 day",
    alt: "A model in a red T-shirt and gray trousers seated on a yellow chair against a dark backdrop.",
  },
  {
    category: "oil",
    file: "IMG_0042.jpg",
    title: "Life Study III",
    medium: "Oil",
    workType: "Classroom model study",
    duration: "2 days",
    alt: "A seated model in a navy top, light trousers and red shoes in a studio lined with easels.",
  },
  {
    category: "oil",
    file: "IMG_0049.jpg",
    title: "Plein Air I",
    medium: "Oil",
    workType: "Plein air painting",
    duration: "2–3 hours",
    alt: "Small figures on a sunny lawn framed by trees, with buildings visible above the foliage.",
  },
  {
    category: "oil",
    file: "IMG_0050.jpg",
    title: "Plein Air II",
    medium: "Oil",
    workType: "Plein air painting",
    duration: "2–3 hours",
    alt: "A view through green foliage toward a stone arch and a pale skyline.",
  },
  {
    category: "oil",
    file: "IMG_0051.jpg",
    title: "Plein Air III",
    medium: "Oil",
    workType: "Plein air painting",
    duration: "2–3 hours",
    alt: "A winding park path between a broad tree trunk and a black lamppost.",
  },
  {
    category: "digital",
    file: "day5.jpg",
    title: "Day 5",
    workType: "Original still life",
    concept: "For this color study, I painted the objects on my desk from life.",
    alt: "An open book resting on a dark phone beside a small green bottle.",
  },
  {
    category: "digital",
    file: "day43.jpg",
    title: "Day 43",
    workType: "Color study",
    referenceNote: "Based on a photo my mom took.",
    alt: "A white cat perched on a glowing lantern among dark leaves.",
  },
  {
    category: "digital",
    file: "Egg.jpg",
    title: "Egg",
    workType: "Original digital painting",
    alt: "A figure with long golden hair surrounded by rabbits and dense foliage.",
  },
  {
    category: "digital",
    file: "changjingday6.jpg",
    title: "Scene Study 6",
    workType: "Scene study from memory",
    alt: "Loose black lines trace a railing and buildings receding along a street.",
  },
  {
    category: "studies",
    file: "changjingday3.jpg",
    title: "Scene Study 3",
    workType: "Scene study",
    alt: "A dark tree trunk frames a sunlit building and a bench in a mostly grayscale scene.",
    photo: null,
  },
  {
    category: "studies",
    file: "changjingday5.jpg",
    title: "Scene Study 5",
    workType: "Scene study",
    alt: "Fine line drawing of an urban street corner with shopfronts and a bicycle.",
    photo: null,
  },
  {
    category: "studies",
    file: "changjingday8.jpg",
    title: "Scene Study 8",
    workType: "Scene study",
    alt: "A fine line drawing of gabled buildings along a waterfront, with birds in the foreground.",
    photo: null,
  },
  {
    category: "studies",
    file: "day4.jpg",
    title: "Day 4",
    workType: "Color study",
    alt: "A warm glow beside a small table in a hazy blue-green room.",
    photo: null,
  },
  {
    category: "studies",
    file: "day21.jpg",
    title: "Day 21",
    workType: "Color study",
    alt: "An orange sunset reflected in the sea beyond dark shoreline rocks.",
    photo: null,
  },
  {
    category: "studies",
    file: "day28.jpg",
    title: "Day 28",
    workType: "Color study",
    alt: "An orange vaulted ceiling and columns reflected in dark water.",
    photo: null,
  },
  {
    category: "studies",
    file: "day30.jpg",
    title: "Day 30",
    workType: "Color study",
    alt: "A narrow alley with a pink wall and dark bags leading toward sunlight.",
    photo: null,
  },
  {
    category: "studies",
    file: "day40.jpg",
    title: "Day 40",
    workType: "Color study",
    alt: "A bright sun framed by dark buildings above a street with red reflections.",
    photo: null,
  },
  {
    category: "studies",
    file: "Untitled-1.jpg",
    title: "Untitled I",
    alt: "A monochrome view through railings toward an archway with small touches of pink.",
    photo: null,
  },
];
