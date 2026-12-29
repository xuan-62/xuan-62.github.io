import { useState, type ReactNode } from "react";
import { RunawayDot } from "./components/RunAwayDot";
import { useTricks } from "./useTricks";
import "./index.css";
import "./App.css";

export function Contacts() {
  return <>
    <a href="https://www.linkedin.com/in/xluo14/">
      <svg aria-hidden="true"><use href="/icons.svg#linkedin-icon"/></svg>LinkedIn ↗
    </a>
    <a href="https://github.com/xuan-62">
      <svg aria-hidden="true"><use href="/icons.svg#github-icon"/></svg>GitHub ↗
    </a>
  </>;
}

type Props = { page: "portfolio" | "timeline" | "art"; children: ReactNode };

export function App({ page, children }: Props) {
  const art = page === "art";
  const chronological = page === "timeline";
  const [showDot, setShowDot] = useState(true);
  const { count, total, discover, trophy } = useTricks(art);

  return <>
    {(art || chronological) && <header>
      <a className="brand" href="/">Xuanzhu</a>
      {art ? <a href="/">← Back to portfolio</a> : <nav>
        <a href="/">Portfolio</a>
        <a href="/timeline/" aria-current="page">Timeline</a>
      </nav>}
    </header>}
    <main className={art ? "art" : undefined}>
      {children}
      {chronological && <a className="back" href="/">← Back to portfolio</a>}
    </main>
    <footer>
      <p>© {new Date().getFullYear()} Xuanzhu</p>
      <span className="trick-count">
        {count === total ? "All tricks found · " : "Tricks found: "}{count}/{total}
      </span>
      <Contacts/>
    </footer>
    <div role="status" aria-atomic="true">
      {trophy && <div className="trophy" key={trophy}>
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 5H2a6 6 0 0 0 6 6M17 5h5a6 6 0 0 1-6 6M12 15v5M8 21h8"/>
          <path d="M7 3h10v6a5 6 0 0 1-10 0Z" fill="var(--social-bg)"/>
        </svg>
        <div>
          <strong>{trophy === "art" ? "Hidden gallery found!" : "You caught the dot!"}</strong>
          <span>{count === total ? "All tricks found" : "Trick discovered"} · {count}/{total}</span>
        </div>
      </div>}
    </div>
    {showDot && <RunawayDot art={art} onComplete={() => discover("dot")} onDisappear={() => setShowDot(false)} />}
  </>;
}
