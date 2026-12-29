import { useRef, useState } from "react";

import { artworks, categories, type Artwork, type Category } from "../data/artworks";

const collections: { title: string; description: string; keys: Category[] }[] = [
  {
    title: "Traditional Explorations",
    description: "Oil paintings, sketches and lithographs.",
    keys: ["oil", "sketches", "lithographs"],
  },
  {
    title: "Digital Art",
    description: "Original pieces, studies of openly licensed photographs and fan art.",
    keys: ["digital", "studies", "fanart"],
  },
];

function artworkOrigin(value?: string) {
  if (!value?.trim()) return "";
  const url = new URL(value);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("VITE_ARTWORK_ORIGIN must be a public HTTPS origin without credentials or a path.");
  }
  return url.origin;
}

const origin = artworkOrigin(import.meta.env.VITE_ARTWORK_ORIGIN);

function imagePath(work: Artwork, file = work.file) {
  if (!file || file === "." || file === ".." || /[/\\]/.test(file)) {
    throw new Error("Expected an artwork filename without a directory.");
  }
  return `${origin}/artwork/${work.category}/${encodeURIComponent(file)}`;
}

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Artwork | null>(null);
  return <>
    <div className="art-intro">
      <h1>Art</h1>
      <p>A little of what I do away from the keyboard.</p>
    </div>
    {collections.map(collection => {
      const works = artworks.filter(work => collection.keys.includes(work.category));
      return <section className="art-collection" key={collection.title}>
        <h2>{collection.title}</h2>
        <p>{collection.description}</p>
        {works.length > 0 && <div className="gallery">
          {works.map(work =>
            <button key={imagePath(work)} aria-haspopup="dialog" aria-label={work.title}
              onClick={() => {
                setSelected(work);
                dialog.current?.showModal();
              }}>
              <img src={imagePath(work, work.thumbnail)} alt={work.alt} loading="lazy"/>
            </button>)}
        </div>}
      </section>;
    })}
    {!artworks.length && <p className="art-empty">I’m preparing a selection of pieces for this gallery.</p>}
    <dialog className="art-viewer" ref={dialog} aria-labelledby="piece-title"
      onClose={() => setSelected(null)}>
      <button onClick={() => dialog.current?.close()}>Close ×</button>
      {selected && <figure>
        <img src={imagePath(selected)} alt={selected.alt}/>
        <figcaption>
          <h3 id="piece-title">{selected.title}</h3>
          <p>{[selected.medium ?? categories[selected.category], selected.year].filter(Boolean).join(" · ")}</p>
          {selected.category === "studies" && <p>
            Digital study after <a href={selected.photo.url}>{selected.photo.title}</a> by {selected.photo.author}
            {" · "}<a href={selected.photo.licenseUrl}>{selected.photo.license}</a>
          </p>}
          {selected.category === "fanart" && <p>Inspired by {selected.basedOn} · {selected.credit}</p>}
          {selected.terms && <p><a href={selected.terms.url}>{selected.terms.label}</a></p>}
        </figcaption>
      </figure>}
    </dialog>
    <p className="art-rights">
      © Xuanzhu. No permission granted for AI training or dataset use of my original work.{" "}
      <a href="/artwork/license.txt">Artwork usage terms</a>
    </p>
  </>;
}
