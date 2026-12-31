import { useEffect, useRef, useState, type ReactNode } from "react";

import { artworks, categories, type Artwork, type Category } from "../data/artworks";

const collections: { title: string; description: string; keys: Category[] }[] = [
  {
    title: "Traditional Explorations",
    description: "Oil paintings, sketches and lithographs.",
    keys: ["oil", "sketches", "lithographs"],
  },
  {
    title: "Digital Art",
    description: "Original work and studies, drawn by hand without generative AI.",
    keys: ["digital", "studies", "fanart"],
  },
];

type ImageInfo = { src: string; width: number; height: number };
declare const __ART_IMAGES__: { thumbnail: ImageInfo; preview: ImageInfo }[];
const images = new Map(artworks.map((work, i) => [work, {
  thumbnail: __ART_IMAGES__[i]?.thumbnail,
  gridSrc: `/__art/thumbnails/${i}.webp`,
  viewerSrc: import.meta.env.DEV ? `/__art/previews/${i}.webp` : __ART_IMAGES__[i].preview.src,
}]));

// Scale width by the square root of the aspect ratio to keep painted area constant.
function previewWidth(width: number, height: number) {
  const scale = 80 * Math.sqrt(width / height);
  return `min(${scale}cqw, ${scale}cqh, 100%)`;
}

function preview(work: Artwork) {
  const { thumbnail: thumb, gridSrc: src } = images.get(work)!;
  if (thumb) return { ...thumb, style: { width: previewWidth(thumb.width, thumb.height) } };
  return {
    src,
    onLoad: ({ currentTarget: img }: React.SyntheticEvent<HTMLImageElement>) => {
      img.style.width = previewWidth(img.naturalWidth, img.naturalHeight);
    },
  };
}

function GalleryArrow() {
  return <svg viewBox="0 0 28 16" width="28" height="16" fill="none" aria-hidden="true">
    <path d="M2 8h23m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

function ArtworkRow({ title, children }: { title: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true, range: "" });
  useEffect(() => {
    const el = row.current!;
    const update = () => {
      const start = el.scrollLeft <= 1;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      const gap = parseFloat(getComputedStyle(el).columnGap);
      const step = el.firstElementChild!.getBoundingClientRect().width + gap;
      if (!step) return;
      const total = el.childElementCount;
      const count = Math.min(total, Math.round((el.clientWidth + gap) / step));
      const offset = Math.max(0, Math.min(total - count, Math.round(el.scrollLeft / step)));
      const range = `${offset + 1}–${offset + count} / ${total}`;
      setEdges(prev => prev.start === start && prev.end === end && prev.range === range
        ? prev : { start, end, range });
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY) return;
      const remaining = el.scrollWidth - el.clientWidth - el.scrollLeft;
      if (event.deltaY > 0 ? remaining <= 1 : el.scrollLeft <= 1) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? el.clientWidth : 1;
      el.scrollLeft += event.deltaY * unit;
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    observer.observe(el.firstElementChild!);
    el.addEventListener("scroll", update);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
      el.removeEventListener("wheel", wheel);
    };
  }, []);
  function move(direction: number) {
    const el = row.current!;
    const step = el.children.length > 1
      ? el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
      : el.clientWidth;
    el.scrollBy({ left: direction * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <>
    <div className="gallery" ref={row} role="region" aria-label={title} tabIndex={0}>{children}</div>
    {!(edges.start && edges.end) && <div className="gallery-controls">
      <span>{edges.range}</span>
      <button disabled={edges.start} aria-label="Previous artwork" onClick={() => move(-1)}><GalleryArrow/></button>
      <button disabled={edges.end} aria-label="Next artwork" onClick={() => move(1)}><GalleryArrow/></button>
    </div>}
  </>;
}

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<Artwork | null>(null);
  const collection = collections.find(group => selected && group.keys.includes(selected.category));
  const sequence = collection ? artworks.filter(work => collection.keys.includes(work.category)) : [];
  const index = selected ? sequence.indexOf(selected) : -1;

  function step(direction: number) {
    if (index < 0 || sequence.length < 2) return;
    setSelected(sequence[(index + direction + sequence.length) % sequence.length]);
    dialog.current?.scrollTo(0, 0);
  }

  return <>
    <div className="art-heading">
      <div className="card-top">
        <small>Xuanzhu</small>
        <a href="/">← Back to portfolio</a>
      </div>
      <div className="art-title">
        <h1>Art</h1>
        <p>A little of what I do away from the keyboard.</p>
      </div>
    </div>
    {collections.map(collection => {
      const works = artworks.filter(work => collection.keys.includes(work.category));
      return <section className="art-collection" key={collection.title}>
        <h2>{collection.title}</h2>
        <p>{collection.description}</p>
        {works.length > 0 && <ArtworkRow title={collection.title}>
          {works.map(work =>
            <figure className="gallery-item" key={work.category + "/" + work.file}>
              <button aria-haspopup="dialog" aria-label={work.title}
                onClick={() => {
                  setSelected(work);
                  dialog.current?.showModal();
                  dialog.current?.scrollTo(0, 0);
                }}>
                <img {...preview(work)} alt={work.alt} loading="lazy"/>
              </button>
              <figcaption>
                <h3>{work.title}</h3>
                <p className="gallery-meta">{[work.medium ?? work.workType ?? categories[work.category], work.duration, work.year].filter(Boolean).join(" · ")}</p>
              </figcaption>
            </figure>)}
        </ArtworkRow>}
      </section>;
    })}
    {!artworks.length && <p className="art-empty">I’m preparing a selection of pieces for this gallery.</p>}
    <dialog className="art-viewer" ref={dialog} aria-labelledby="piece-title"
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
      onClose={() => setSelected(null)}>
      <div className="viewer-toolbar">
        {sequence.length > 1 && <span>{index + 1} / {sequence.length}</span>}
        <button className="viewer-close" onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
      {selected && <figure
        onTouchStart={event => {
          const first = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start || event.touches.length) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.x;
          if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - start.y) * 1.5)) {
            step(dx < 0 ? 1 : -1);
          }
        }}>
        <div className="viewer-stage">
          {sequence.length > 1 && <button aria-label="Previous artwork" onClick={() => step(-1)}><span>←</span></button>}
          <img key={selected.file} src={images.get(selected)!.viewerSrc} alt={selected.alt}/>
          {sequence.length > 1 && <button aria-label="Next artwork" onClick={() => step(1)}><span>→</span></button>}
        </div>
        <figcaption>
          <h3 id="piece-title" aria-live="polite">{selected.title}</h3>
          <dl className="art-details">
            {selected.medium && <div><dt>Medium</dt><dd>{selected.medium}</dd></div>}
            <div><dt>Type</dt><dd>{selected.workType ?? categories[selected.category]}</dd></div>
            {selected.duration && <div><dt>Painting time</dt><dd>{selected.duration}</dd></div>}
            {selected.year != null && <div><dt>Year</dt><dd>{selected.year}</dd></div>}
          </dl>
          {selected.concept?.trim() && <div className="art-concept">
            <p>{selected.concept.trim()}</p>
          </div>}
          {selected.referenceNote && <p>{selected.referenceNote}</p>}
          {selected.category === "studies" && !selected.referenceNote && <p>Drawn from a licensed photograph, with my own creative changes.</p>}
          {selected.category === "studies" && selected.photo && <p>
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
