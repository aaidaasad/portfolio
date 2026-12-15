import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from './Hero';
import { About } from './About';
import { Ring } from './Ring';
import { Work } from './Work';
import { Tools } from './Tools';
import { Contact } from './Contact';

export function Home() {
  const { pathname, state, key } = useLocation();
  const arrived = useRef(false);

  useEffect(() => {
    document.title = 'Aaida Asad, game, 3D and graphic designer';
    if (state?.keepScroll) return;
    const section = pathname.split('/')[1];
    const el = section && document.getElementById(section);
    // Glide between sections, but jump straight there when arriving from another page.
    const behavior = arrived.current ? 'auto' : 'instant';
    arrived.current = true;
    if (el) el.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, state, key]);

  return (
    <>
      <Hero />
      <About />
      <Ring />
      <Work />
      <Tools />
      <Contact />
    </>
  );
}
