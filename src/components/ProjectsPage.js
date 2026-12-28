import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'react-bootstrap-icons';
import { categories, inCategory, labelsFor } from '../data/projects';

export function ProjectsPage() {
  const { category } = useParams();
  const active = categories.find((c) => c.id === category) ?? categories[0];
  const list = inCategory(active.id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = `${active.label} · Aaida Asad`;
  }, [active.label]);

  return (
    <section className="projects-page">
      <header className="projects-page__head">
        <div className="wrap">
          <Link to="/" className="back"><ArrowLeft aria-hidden="true" /> Back to home</Link>
          <div className="projects-page__title">
            <div>
              <span className="eyebrow eyebrow--light">Categories</span>
              <h1>{active.label}</h1>
            </div>
            <p className="lead">{active.blurb}</p>
          </div>
        </div>
      </header>

      <div className="projects-page__bar">
        <div className="wrap">
          <nav className="cats-bar" aria-label="Project categories">
            {categories.map((c) => {
              const count = inCategory(c.id).length;
              return (
                <Link
                  key={c.id}
                  to={c.id === 'all' ? '/work' : `/work/${c.id}`}
                  aria-current={c.id === active.id ? 'page' : undefined}
                >
                  <span>{c.label}</span>
                  <small>{count || 'Soon'}</small>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="wrap projects-page__body">
        {list.length > 0 ? (
          <div className="work__list" key={active.id}>
            {list.map((p, i) => (
              <Link to={`/projects/${p.slug}`} className="card" key={p.slug} style={{ '--i': i }}>
                <span className={`card__frame${p.coverContain ? ' card__frame--contain' : ''}`}>
                  <img src={p.categoryCovers?.[active.id] ?? p.cover} alt="" loading="lazy" />
                </span>
                <span className="card__meta">
                  <small>{labelsFor(p)}</small>
                  <ArrowUpRight aria-hidden="true" />
                </span>
                <strong className="card__title">{p.title}</strong>
                <span className="card__text">{p.categorySummaries?.[active.id] ?? p.summary}</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>{active.label} is coming soon</h3>
            <p>Still adding projects here. Browse another category or reach out if you’d like to see more.</p>
            <div className="empty__actions">
              <Link to="/work" className="btn">View all work</Link>
              <Link to="/contact" className="btn btn--outline">Get in touch</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
