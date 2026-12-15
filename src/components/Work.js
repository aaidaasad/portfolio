import { useEffect, useRef } from 'react';
import { Link, useMatch } from 'react-router-dom';
import { categories, inCategory, labelsFor } from '../data/projects';

export function Work() {
  const id = useMatch('/work/:category')?.params.category;
  const active = categories.find((c) => c.id === id) ?? categories[0];
  const list = inCategory(active.id);
  const tabs = useRef(null);

  // On phones the list scrolls sideways: keep the chosen section in view.
  useEffect(() => {
    const nav = tabs.current;
    const el = nav.querySelector('[aria-current]');
    if (nav.scrollTo) nav.scrollTo({ left: el.offsetLeft - 24, behavior: 'smooth' });
  }, [active.id]);

  return (
    <section className="work" id="work">
      <div className="wrap work__grid">
        <div className="work__side">
          <h2>Work</h2>
          <nav className="cats" aria-label="Project sections" ref={tabs}>
            {categories.map((c) => {
              const n = inCategory(c.id).length;
              return (
                <Link
                  key={c.id}
                  to={`/work/${c.id}`}
                  state={{ keepScroll: true }}
                  replace
                  aria-current={c.id === active.id ? 'true' : undefined}
                >
                  <span>{c.label}</span>
                  <small>{n || 'Soon'}</small>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="work__list" key={active.id} aria-live="polite">
          {list.map((p, i) => (
            <Link to={`/projects/${p.slug}`} className="card" key={p.slug} style={{ '--i': i }}>
              <span className="card__frame"><img src={p.cover} alt="" loading="lazy" /></span>
              <span className="card__top">
                <strong>{p.title}</strong>
                <small>{labelsFor(p)}</small>
              </span>
              <span className="card__text">{p.summary}</span>
            </Link>
          ))}
          {!list.length && (
            <div className="empty">
              <h3>{active.label} is coming soon</h3>
              <p>There’s nothing in this section yet. If you have a project in mind, I’d love to hear about it.</p>
              <Link to="/contact" className="btn">Contact me</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
