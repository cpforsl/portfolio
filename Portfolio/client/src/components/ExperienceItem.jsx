export default function ExperienceItem({ item }) {
  return (
    <article className="exp-item">
      <header>
        <h3>{item.role}</h3>
        <p className="muted">{item.company}{item.location ? `, ${item.location}` : ''} • {item.period}</p>
      </header>
      {item.bullets?.length ? (
        <ul>
          {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      ) : null}
    </article>
  );
}
