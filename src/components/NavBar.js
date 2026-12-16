import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wordmark } from './Wordmark';

export function NavBar() {
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 28);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [pathname]);

  return (
    <header className={`nav nav--dark ${solid ? 'nav--solid' : ''}`}>
      <Link to="/" className="nav__brand" aria-label="Aaida Asad, home">
        <Wordmark className="nav__mark" />
      </Link>
      <nav aria-label="Main">
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/contact" className="nav__cta">Contact</Link>
      </nav>
    </header>
  );
}
