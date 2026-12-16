import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from './Hero';
import { Tools } from './Tools';
import { About } from './About';
import { Platforms } from './Platforms';
import { Ring } from './Ring';
import { Work } from './Work';
import { Contact } from './Contact';

export function Home() {
  const { pathname, state, key } = useLocation();
  const arrived = useRef(false);

  useEffect(() => {
    document.title = 'Aaida Asad · Game, 3D, Graphic & Campaign Designer';
    if (state?.keepScroll) return;
    const section = pathname.split('/')[1];
    const el = section && document.getElementById(section);
    const behavior = arrived.current ? 'auto' : 'instant';
    arrived.current = true;
    if (el) el.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, state, key]);

  return (
    <>
      <Hero />
      <Tools />
      <About />
      <Platforms />
      <Work />
      <Ring />
      <Contact />
    </>
  );
}
