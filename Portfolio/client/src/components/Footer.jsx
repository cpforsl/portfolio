export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <p>&copy; <span aria-label="year">{new Date().getFullYear()}</span> Clinton Forslund</p>
    </footer>
  );
}
