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
2. In the bucket settings, connect a custom domain such as
   `images.example.com` in the same Cloudflare account.
3. Upload [robots.txt](public/robots.txt) at the bucket root as plain text.
   Configure crawler policies separately for the image host.
4. Upload each preview with an object key such as `artwork/oil/sunset.webp`.
   The gallery uses the optional `thumbnail` filename for the grid and
   `file` for the enlarged view. Both belong in the same category folder.
5. Set `VITE_ARTWORK_ORIGIN=https://images.example.com` in `.env.production`
   using your actual domain. Use `.env.local` for local testing. Never put
   access keys, tokens or private links in client configuration.
6. Run `npm run build` and `npm run preview` to check the gallery before
   deployment. Changing the image domain does not change the site's URL.

```ts
{
  category: "oil",
  file: "sunset.webp",
  thumbnail: "sunset-small.webp",
  title: "Sunset",
  alt: "Orange light falling across a river at dusk",
}
```

| Category folder | Collection |
| --- | --- |
| `oil` | Oil paintings |
| `sketches` | Sketches |
| `lithographs` | Lithographs |
| `digital` | Original digital art |
| `studies` | Digital studies of openly licensed photographs |
| `fanart` | Fan art |

Traditional Explorations groups oil paintings, sketches and lithographs.
Digital Art groups original digital pieces, photo studies and fan art.
Each record uses `category`, `file` (filename only), `title` and `alt`.
Add `year` (number) and `medium` (for example, "Oil on canvas") to the
record to show those details in the enlarged view.
For studies, add `photo` with the source title, author, URL, license and
license URL. For fan art, add `basedOn` and `credit`. Use `terms` for a
separate license covering the displayed piece.
