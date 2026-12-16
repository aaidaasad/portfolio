import { useEffect, useRef } from 'react';
import { Link, useMatch } from 'react-router-dom';
import { categories, inCategory, labelsFor } from '../data/projects';

export function Work() {
  const id = useMatch('/work/:category')?.params.category;
  const active = categories.find((c) => c.id === id) ?? categories[0];
  const list = inCategory(active.id);
  const tabs = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const nav = tabs.current;
    const el = nav?.querySelector('[aria-current]');
    if (nav?.scrollTo && el) nav.scrollTo({ left: el.offsetLeft - 24, behavior: 'smooth' });
  }, [active.id]);

  const jumpToGrid = () => {
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="what-card">
          <div className="what-card__intro">
            <h2>What<br />I do</h2>
            <i className="star" aria-hidden="true" />
            <p>
              Select a discipline to explore projects across interactive games, 3D-printed product design, visual branding, campus marketing campaigns, and event photography.
            </p>
          </div>

          <div className="what-grid" role="list" aria-label="Disciplines">
            {categories.map((c, idx) => {
              const count = inCategory(c.id).length;
              const isCurrent = c.id === active.id;
              return (
                <Link
                  key={c.id}
                  to={`/work/${c.id}`}
                  state={{ keepScroll: true }}
                  replace
                  onClick={jumpToGrid}
                  className={`what-tile ${isCurrent ? 'is-active' : ''}`}
                  role="listitem"
                >
                  <span className={`what-tile__img ${c.thumb ? '' : 'is-empty'}`}>
                    {c.thumb ? <img src={c.thumb} alt="" loading="lazy" /> : <i className="star" aria-hidden="true" />}
                  </span>
                  <span className="what-tile__title">{c.label}</span>
                  <span className="what-tile__blurb">{c.blurb}</span>
                  <span className="what-tile__foot">
                    <b>{String(idx).padStart(2, '0')}</b>
                    <small>{count ? `${count} ${count === 1 ? 'project' : 'projects'}` : 'Soon'}</small>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="wrap work__grid" ref={gridRef}>
        <div className="work__side">
          <h2>Selected work</h2>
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
              <span className="card__frame">
                <img src={p.cover} alt="" loading="lazy" />
              </span>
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
