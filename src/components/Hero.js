import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, PauseFill, PlayFill } from 'react-bootstrap-icons';
import { bySlug, heroSlides } from '../data/projects';
import { useOnScreen, useReducedMotion } from '../hooks';

const HOLD = 5500;

export function Hero() {
  const reduced = useReducedMotion();
  const [ref, visible] = useOnScreen();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);
  const count = heroSlides.length;
  const playing = !paused && !reduced;
  const running = playing && visible;
  const go = (i) => setIndex((i + count) % count);

  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), HOLD);
    return () => clearTimeout(t);
  }, [running, index, count]);

  const current = bySlug(heroSlides[index].slug);

  return (
    <section
      className="hero"
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {heroSlides.map((s, i) => (
        <div
          key={s.slug}
          className={`hero__slide ${s.art ? 'hero__slide--art' : ''} ${i === index ? 'is-on' : ''}`}
          style={s.art ? { background: s.art } : undefined}
          aria-hidden="true"
        >
          <img src={s.src} alt="" />
        </div>
      ))}
      <div className="hero__shade" />

      <div className="hero__body wrap">
        <h1>
          <span><b>Aaida Asad designs</b></span>
          <span><b>games, illustrations</b></span>
          <span><b>and brands.</b></span>
        </h1>
        <div className="hero__bar">
          <Link to={`/projects/${current.slug}`} className="hero__caption" key={current.slug}>
            <strong>{current.title}</strong>
            <span>{current.summary}</span>
          </Link>
          <div className="hero__controls">
            <div className="dashes">
              {heroSlides.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  className={i === index ? 'is-on' : ''}
                  aria-label={`Show ${bySlug(s.slug).title}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                >
                  <i style={{ animationDuration: `${HOLD}ms` }} className={running ? 'runs' : ''} key={`${index}-${running}`} />
                </button>
              ))}
            </div>
            <button type="button" className="round" aria-label="Previous project" onClick={() => go(index - 1)}><ChevronLeft /></button>
            {!reduced && (
              <button type="button" className="round" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPaused(!paused)}>
                {playing ? <PauseFill /> : <PlayFill />}
              </button>
            )}
            <button type="button" className="round" aria-label="Next project" onClick={() => go(index + 1)}><ChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
