import { Cover } from "./Illustrations";
import { categoryOf, type Entry } from "../data/timeline";

export function TimelineEntry({ project }: { project: Entry }) {
  const category = categoryOf(project);
  const date = project.period ?? new Date(project.date).toLocaleDateString("en-US", {
    year: "numeric", month: project.date.length > 4 ? "short" : undefined, timeZone: "UTC",
  });

  return <article className={category.toLowerCase()} data-contract={"type" in project && project.type === "Part-time contract" || undefined}>
    <div className="meta">
      <small>{category === "Projects" ? "Project" : category}</small>
      <span>{date}</span>
      {"duration" in project && project.duration && <span>≈ {project.duration}</span>}
    </div>
    {"highlights" in project && project.highlights ? (
      <div className="featured-job">
        <h3>{project.role}</h3>
        <strong>{project.company}</strong>
        <p className="location">{project.location}</p>
        <p>{project.description}</p>
        <dl className="expertise">
          {project.highlights.map(({ area, work }) =>
            <div key={area}><dt>{area}</dt><dd>{work}</dd></div>)}
        </dl>
        <ul className="technologies" aria-label="Technologies">
          {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
      </div>
    ) : "company" in project ? (
      <details className="job">
        <summary><strong>{project.company}</strong><span>{project.role}</span></summary>
        <p className="location">{project.location}</p>
        <p>{project.description}</p>
      </details>
    ) : "school" in project ? (
      <div>
        <h3>{project.school}</h3>
        <strong>{project.degree}</strong>
        {project.detail && <p>{project.detail}</p>}
        {project.courses && <>
          <h4>Relevant Coursework</h4>
          <ul className="coursework">
            {project.courses.map(course => <li key={course}>{course}</li>)}
          </ul>
        </>}
      </div>
    ) : (
      <div className="project">
        {project.type !== "Part-time contract" && <Cover type={project.type}/>}
        <div>
          <small>{project.type}</small>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <details>
            <summary>Technical details</summary>
            <p className="stack-list">{project.stack}</p>
            <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
          </details>
          {project.links.map(([label, url]) => <a key={url} href={url}>{label} ↗</a>)}
        </div>
      </div>
    )}
  </article>;
}
