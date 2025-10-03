export default function Header({ name, preferredName, location, phone, email, github }) {
  return (
    <header className="site-header" role="banner">
      <div>
        <h1>{name} <span className="muted">({preferredName})</span></h1>
        <p className="contact" aria-label="contact details">
          <span>{location}</span> | <a href={`tel:${phone}`}>{phone}</a> | <a href={`mailto:${email}`}>{email}</a>
        </p>
        {github && (
          <p>
            <a href={github} rel="noopener noreferrer" target="_blank">GitHub Profile</a>
          </p>
        )}
      </div>
    </header>
  );
}
