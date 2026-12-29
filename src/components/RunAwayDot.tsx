import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./RunAwayDot.css";

type Position = { x: number; y: number };
type Props = { art: boolean; onComplete: () => void; onDisappear: () => void };

const finish = 16;
const pause = 6000;
const lines: Partial<Record<number, string>> = {
  4: "Oh, hi!",
  6: "I help Xuanzhu test the site.",
  8: "Today we're testing the chase button.",
  10: "That's me.",
  12: "So far, running works.",
  14: "Let's test catching.",
};

const size = 32;
const random = (length: number) => 8 + Math.random() * Math.max(0, length - size - 16);

function findPosition(previous?: Position) {
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  const controls = Array.from(document.querySelectorAll("a, summary, button:not(.runaway)"),
    el => el.getBoundingClientRect());
  const text = Array.from(document.querySelectorAll("h1,h2,h3,p,li,strong,small,time,.duration"),
    el => el.getBoundingClientRect());
  const clear = ({ x, y }: Position, rects: DOMRect[]) => rects.every(rect =>
    x + size < rect.left || x > rect.right || y + size < rect.top || y > rect.bottom);
  let fallback: Position | undefined;
  for (let i = 0; i < 60; i++) {
    const point = { x: random(width), y: random(height) };
    if (previous && Math.hypot(point.x - previous.x, point.y - previous.y) < 80) continue;
    if (!clear(point, controls)) continue;
    fallback ??= point;
    if (clear(point, text)) return point;
  }
  return fallback ?? { x: 0, y: height / 2 };
}

export function RunawayDot({ art, onComplete, onDisappear }: Props) {
  const [position, setPosition] = useState<Position>();
  const [attempts, setAttempts] = useState(0);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [replay, setReplay] = useState(false);
  const lastChase = useRef(0);
  const ending = attempts === finish;

  useLayoutEffect(() => {
    const reposition = () => setPosition(findPosition());
    reposition();
    window.addEventListener("resize", reposition);
    return () => window.removeEventListener("resize", reposition);
  }, []);

  useEffect(() => {
    if (!attempts || ending) return;
    const fade = window.setTimeout(() => setMessage(""), 2300);
    const idle = attempts >= 4
      ? window.setTimeout(() => setMessage("I'll save your spot."), pause)
      : undefined;
    const quiet = window.setTimeout(() => setMessage(""), pause + 2500);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(idle);
      window.clearTimeout(quiet);
    };
  }, [attempts, ending]);

  useEffect(() => {
    if (!position || ending) return;
    const avoidLinks = () => {
      const { x, y } = position;
      for (const link of document.querySelectorAll("a, summary")) {
        const rect = link.getBoundingClientRect();
        if (x < rect.right && x + size > rect.left && y < rect.bottom && y + size > rect.top) {
          setPosition(findPosition(position));
          break;
        }
      }
    };
    window.addEventListener("scroll", avoidLinks, { passive: true });
    window.addEventListener("hashchange", avoidLinks);
    return () => {
      window.removeEventListener("scroll", avoidLinks);
      window.removeEventListener("hashchange", avoidLinks);
    };
  }, [position, ending]);

  function escape(touch = false) {
    if (ending) return;
    const next = attempts + 1;
    const now = performance.now();
    const elapsed = now - lastChase.current;
    lastChase.current = now;

    if (next === finish) onComplete();
    else if (attempts >= 4 && elapsed >= pause) setMessage("Welcome back! Missed you.");
    else if (replay && next === 1) setMessage("One more test run!");
    else if (touch && next === 2) setMessage("Tiny high five!");
    else if (art && next === 3) setMessage("Shh. I'm posing as a dab of paint.");
    else if (next === 5 && elapsed < 650) setMessage("Whee! Low latency!");
    else if (lines[next]) setMessage(lines[next]);
    setAttempts(next);
    setPosition(findPosition(position));
  }

  async function share() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
  }

  if (!position) return null;
  const { x, y } = position;
  const above = y > window.innerHeight / 2;
  return <>
    <button
      className="runaway"
      aria-label="Chase the dot"
      style={{ transform: `translate(${x}px, ${y}px)` }}
      onPointerEnter={event => { if (event.pointerType === "mouse") escape(); }}
      onClick={event => escape((event.nativeEvent as PointerEvent).pointerType === "touch")}
    />
    {(ending || message) && (
      <div className={ending ? "dot-note ending-content" : "dot-note"} style={{
        left: `clamp(8px, ${x + size / 2 - 112}px, 100vw - 232px)`,
        top: ending ? `clamp(8px, ${y - 120}px, 100dvh - 288px)` : above ? y - 8 : y + size + 8,
        transform: !ending && above ? "translateY(-100%)" : undefined,
      }}>
        {ending ? <>
          <div className="ending-copy">
            <strong>You caught me!</strong>
            <p>All tests passed. Thanks for pairing with me!</p>
            <a href="https://www.linkedin.com/in/xluo14/">Meet Xuanzhu ↗</a>
          </div>
          <div className="ending-actions">
            <button onClick={share}>{copied ? "Link copied!" : "Copy link"}</button>
            <button onClick={() => {
              setCopied(false);
              setMessage("");
              setReplay(true);
              setAttempts(0);
              setPosition(findPosition(position));
            }}>Play again</button>
            <button onClick={onDisappear}>Goodnight</button>
          </div>
        </> : message}
      </div>
    )}
  </>;
}
