import { useEffect, useState } from "react";
import { App } from "../App";
import { TimelineEntry } from "../components/TimelineEntry";
import { timeline, categories, categoryOf, type Category } from "../data/timeline";

export default function Timeline() {
  const [filter, setFilter] = useState<Category>("All");
  const entries = timeline.filter(item => filter === "All" || categoryOf(item) === filter);
  const years = [...new Set(entries.map(item => item.date.slice(0, 4)))];
  const [active, setActive] = useState("");

  useEffect(() => {
    const groups = Array.from(document.querySelectorAll<HTMLElement>(".year"));
    function trackYear() {
      const current = groups.filter(group => group.getBoundingClientRect().top <= 120).pop();
      setActive((current ?? groups[0]).id);
    }
    trackYear();
    window.addEventListener("scroll", trackYear, { passive: true });
    window.addEventListener("resize", trackYear);
    return () => {
      window.removeEventListener("scroll", trackYear);
      window.removeEventListener("resize", trackYear);
    };
  }, [filter]);

  return <App page="timeline">
    <section className="timeline" aria-label="Timeline">
      <div className="section-title">
        <h1>Timeline</h1>
        <div className="filters" role="group" aria-label="Filter timeline">
          {categories.map(category =>
            <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category}
            </button>)}
        </div>
      </div>
      <nav className="years" aria-label="Jump to year">
        {years.map(year => <button key={year} aria-current={active === year ? "true" : undefined}
          onClick={() => {
            const section = document.getElementById(year);
            section?.focus({ preventScroll: true });
            section?.scrollIntoView();
            setActive(year);
          }}>{year}</button>)}
      </nav>
      {years.map(year =>
        <section className="year" key={year} id={year} tabIndex={-1} aria-label={year}>
          <h2>{year}</h2>
          <div className="entries">
            {entries.filter(item => item.date.startsWith(year)).map(item =>
              <TimelineEntry key={"company" in item ? item.company : "school" in item ? item.school : item.title} project={item}/>)}
          </div>
        </section>)}
    </section>
  </App>;
}
