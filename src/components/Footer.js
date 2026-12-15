import { Link } from 'react-router-dom';
import { site } from '../data/site';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Link to="/" className="wordmark footer__mark" aria-label="Aaida Asad, back to the top" />
        <div className="footer__row">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <nav aria-label="Footer">
            <a href={`mailto:${site.email}`}>Email</a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={site.itch} target="_blank" rel="noreferrer">itch.io</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
