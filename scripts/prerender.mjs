import { readFile, writeFile } from "node:fs/promises";
import { pages } from "../dist-ssr/prerender.js";

const origin = "https://xuan-62.github.io";
const urls = [];
for (const [route, render] of Object.entries(pages)) {
  const file = `dist${route}index.html`;
  const html = await readFile(file, "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const root = '<div id="root"></div>';
  const body = render();
  if (!title || !description || !html.includes(root) || !body.includes("<h1")) {
    throw new Error(`Missing metadata, root or page heading in ${file}`);
  }

  const url = origin + route;
  urls.push(url);
  const metadata = [
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
  ];
  if (route === "/") {
    metadata.push(
      `<meta property="og:image" content="${origin}/og-image.png" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Xuanzhu — Full-stack software engineer working with C#/.NET, React and TypeScript" />',
    );
    const person = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Xuanzhu",
      jobTitle: "Software Engineer",
      url,
      sameAs: ["https://github.com/xuan-62", "https://www.linkedin.com/in/xluo14/"],
    };
    metadata.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`);
  }
  await writeFile(file, html
    .replace("</head>", () => metadata.join("\n    ") + "\n  </head>")
    .replace(root, () => `<div id="root">${body}</div>`));
}

await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`);
await writeFile("dist/robots.txt", `\nSitemap: ${origin}/sitemap.xml\n`, { flag: "a" });
console.log("Prerendered", urls.join(", "));
