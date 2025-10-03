export default function Nav({ onLoginClick, isAuthed, onLogout }) {
  return (
    <nav aria-label="Primary">
      <ul className="nav">
        <li><a href="#summary">Summary</a></li>
        <li><a href="#skills">Technical Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#education">Education & Certifications</a></li>
        <li><a href="#experience">Professional Experience</a></li>
        <li><a href="#additional">Additional Information</a></li>
        <li style={{ marginLeft: 'auto' }}>
          {!isAuthed ? (
            <button type="button" onClick={onLoginClick} aria-label="Admin login">Admin</button>
          ) : (
            <button type="button" onClick={onLogout} aria-label="Log out">Log out</button>
          )}
        </li>
      </ul>
    </nav>
  );
}
