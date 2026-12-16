import { Link } from 'react-router-dom';
import { site } from '../data/site';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <Link to="/" className="footer__brand" aria-label="Aaida Asad, back to the top">
          <Wordmark className="footer__mark" />
        </Link>
        <span className="footer__copy">© {new Date().getFullYear()} {site.name}</span>
        <nav aria-label="Footer">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={site.itch} target="_blank" rel="noreferrer">itch.io</a>
        </nav>
      </div>
      <div className="footer__strip" aria-hidden="true">
        <span>STRATEGY</span>
        <span className="dot">·</span>
        <span>CREATIVITY</span>
        <span className="dot">·</span>
        <span>PURPOSE</span>
      </div>
    </footer>
  );
}
