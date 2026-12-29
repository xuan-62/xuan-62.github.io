import { App, Contacts } from "../App";
import { TimelineEntry } from "../components/TimelineEntry";
import { timeline, categoryOf } from "../data/timeline";

const sections = [
  { category: "Work", title: "Professional experience" },
  { category: "Projects", title: "Selected engineering projects" },
  { category: "Education", title: "Education" },
] as const;

const archivedProjects = timeline.filter(entry => "title" in entry && !entry.selected);

export default function Portfolio() {
  return <App page="portfolio">
    <CallingCard/>
    <div className="portfolio">
      <nav className="shortcuts" aria-label="Portfolio sections">
        {sections.map(({ category }) =>
          <button key={category} onClick={() => {
            const heading = document.getElementById(category);
            heading?.focus({ preventScroll: true });
            heading?.scrollIntoView();
          }}>{category} ↓</button>)}
      </nav>
      {sections.map(({ category, title }) =>
        <section key={category} className={`group group-${category.toLowerCase()}`} aria-labelledby={category}>
          <h2 id={category} tabIndex={-1}>{title}</h2>
          <div className="collection">
            {timeline.filter(entry => categoryOf(entry) === category && !archivedProjects.includes(entry)).map(entry =>
              <TimelineEntry key={"company" in entry ? entry.company : "school" in entry ? entry.school : entry.title} project={entry}/>)}
          </div>
          {category === "Projects" && archivedProjects.length > 0 &&
            <details className="archive">
              <summary>Project archive ({archivedProjects.length})</summary>
              <div className="collection">
                {archivedProjects.map(entry => "title" in entry &&
                  <TimelineEntry key={entry.title} project={entry}/>)}
              </div>
            </details>}
        </section>)}
    </div>
  </App>;
}

function CallingCard() {
  return <section className="calling-card" aria-label="Introduction">
    <div className="card-top">
      <small>Software Engineer</small>
      <a href="/timeline/">Timeline ↗</a>
    </div>
    <div className="card-body">
      <h1>Xuanzhu</h1>
      <div>
        <p>I build full-stack products with <strong>C# and .NET</strong>, from the first database design to the React interface and production support.</p>
        <p className="personal">Outside of software, I like to <a href="/art/">make art</a>.</p>
      </div>
    </div>
    <div className="contacts"><Contacts/></div>
  </section>;
}
