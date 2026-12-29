import { useEffect, useRef, useState } from "react";

const tricks = ["art", "dot"] as const;
type Trick = typeof tricks[number];

export function useTricks(art: boolean) {
  const found = useRef(new Set<Trick>());
  const [count, setCount] = useState(0);
  const [trophy, setTrophy] = useState<Trick | null>(null);

  function discover(trick: Trick) {
    if (found.current.has(trick)) return;
    found.current.add(trick);
    setCount(found.current.size);
    setTrophy(trick);
    try {
      sessionStorage.setItem(`trick:${trick}`, "1");
    } catch {
      // Keep tracking on this page when storage is blocked.
    }
  }

  useEffect(() => {
    if (!trophy) return;
    const timer = window.setTimeout(() => setTrophy(null), 3200);
    return () => window.clearTimeout(timer);
  }, [trophy]);

  useEffect(() => {
    function restore(event?: PageTransitionEvent) {
      if (event?.persisted) setTrophy(null);
      try {
        for (const trick of tricks) {
          if (sessionStorage.getItem(`trick:${trick}`) === "1") found.current.add(trick);
        }
        setCount(found.current.size);
      } catch {
        // Keep the in-memory progress.
      }
      if (art) discover("art");
    }
    restore();
    // Back/forward navigation may restore a cached document.
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, [art]);

  return { count, total: tricks.length, discover, trophy };
}
