import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function NavBar() {
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  const isProject = pathname.startsWith('/projects/');

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 28);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [pathname]);

  return (
    <header className={`nav ${solid ? 'nav--solid' : ''} ${isProject ? 'nav--dark' : ''}`}>
      <Link to="/" className="wordmark nav__mark" aria-label="Aaida Asad, home" />
      <nav aria-label="Main">
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/contact" className="nav__cta">Contact</Link>
      </nav>
    </header>
  );
}
