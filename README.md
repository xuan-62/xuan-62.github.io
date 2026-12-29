# Zone

Xuanzhu’s personal website, built with React, TypeScript and Vite.

## Development

Use Node.js 22.12+ and run `npm ci`, then `npm run dev`.
On Windows with PowerShell script restrictions, use `npm.cmd` in place of `npm`.

| Route | HTML and metadata | React page |
| --- | --- | --- |
| `/` | `index.html` | `src/pages/Portfolio.tsx` |
| `/timeline/` | `timeline/index.html` | `src/pages/Timeline.tsx` |
| `/art/` | `art/index.html` | `src/pages/Artwork.tsx` |

Edit projects, experience and education in `src/data/`. The portfolio and
timeline share these records. Legacy hash links redirect in `src/main.tsx`.

## Static build

Run `npm run lint` and `npm run build`, then `npm run preview` to inspect the
prerendered site. The build uses `src/prerender.tsx` to render the pages and
`scripts/prerender.mjs` to insert the HTML, canonical URLs, Open Graph tags
and home page structured data. It also writes the sitemap and its robots.txt
entry. Update `origin` in that script when switching domains.

GitHub Pages deploys only `dist/`. The intermediate server bundle in
`dist-ssr/` stays out of the published site.

## Artwork

See the [artwork license](ARTWORK-LICENSE.md). The crawler rules in
[`public/robots.txt`](public/robots.txt) cover previews served under
`/artwork/`. Keep original files outside the public repository.
Add records to [artworks.ts](src/data/artworks.ts). For local previews
use `public/artwork/<category>/` and leave the image origin blank.

### Cloudflare R2

1. Create a dedicated bucket for public previews. Keep originals and
   source files elsewhere. Leave the public development URL disabled.
2. Connect `art.xuanzhudev.com` in the bucket settings.
3. Upload [the image host's crawler rules](r2/robots.txt) to the bucket
   root as `robots.txt`. The table below lists the folder for each category.
4. Upload previews such as `traditional/oil/sunset.webp`. Put separate
   thumbnails in `thumbnails/` with unique filenames distinct from the previews.
5. Development and production both use `https://art.xuanzhudev.com`.
   To serve local images during development, set `VITE_ARTWORK_ORIGIN=`
   in `.env.development.local` and restart the dev server. Never put
   access keys, tokens or private links in client configuration.
6. Run `npm run build` and `npm run preview` to check the gallery before
   deployment. Changing the image domain does not change the site's URL.

```ts
{
  category: "oil",
  file: "sunset.webp",
  thumbnail: "sunset-small.webp",
  title: "Sunset",
  medium: "Oil on canvas",
  workType: "Color study",
  concept: "I wanted the river to hold the last light.\n\nI left the sky almost gray.",
  alt: "Orange light falling across a river at dusk",
}
```

The optional `concept` appears under “Behind the work” when a visitor opens
the piece. Separate paragraphs with `\n\n`. Omit it to hide the section.

| Category | R2 folder | Collection |
| --- | --- | --- |
| `oil` | `traditional/oil/` | Oil paintings |
| `sketches` | `traditional/sketches/` | Sketches |
| `lithographs` | `traditional/lithography/` | Lithographs |
| `digital` | `digital/original/` | Original digital art |
| `studies` | `digital/studies/` | Digital studies of openly licensed photographs |
| `fanart` | `digital/fanart/` | Fan art |

Traditional Explorations groups oil paintings, sketches and lithographs.
Digital Art groups original digital pieces, photo studies and fan art.
Each record uses `category`, `file` (filename only), `title` and `alt`.
Add `year` (number) and `medium` (for example, "Oil on canvas") to the
record to show those details in the enlarged view.
For studies, add `photo` with the source title, author, URL, license and
license URL. For fan art, add `basedOn` and `credit`. Use `terms` for a
separate license covering the displayed piece.
