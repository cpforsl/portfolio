export default function ProjectCard({ project }) {
  return (
    <article className="card" aria-label={`Project: ${project.title}`}>
      <header>
        <h3>{project.title}</h3>
        {project.tech?.length ? (
          <ul className="tags" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ) : null}
      </header>
      {project.description && <p>{project.description}</p>}
      {project.highlights?.length ? (
        <ul>
          {project.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      ) : null}
      {project.links?.length ? (
        <p className="links">
          {project.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer noopener">{l.label}</a>
          ))}
        </p>
      ) : null}
    </article>
  );
}
