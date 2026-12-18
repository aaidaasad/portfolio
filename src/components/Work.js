import { Link } from 'react-router-dom';
import { ArrowRight } from 'react-bootstrap-icons';
import { categories, inCategory } from '../data/projects';

export function Work() {
  return (
    <section className="work" id="work" aria-label="What I do">
      <div className="wrap">
        <div className="what-card">
          <div className="what-card__intro">
            <h2>WHAT<br />I DO</h2>
            <p>
              Click any category to see my work across games, 3D printing, logos, branding, marketing campaigns, and photography.
            </p>
            <Link to="/work" className="what-card__all">
              <span>Browse all work</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="what-grid" role="list" aria-label="Disciplines">
            {categories.filter((c) => c.id !== 'all').map((c, idx) => {
              const count = inCategory(c.id).length;
              return (
                <Link
                  key={c.id}
                  to={`/work/${c.id}`}
                  className="what-tile"
                  role="listitem"
                >
                  <span className={`what-tile__img ${c.thumb ? '' : 'is-empty'}${c.thumbContain ? ' what-tile__img--contain' : ''}`}>
                    {c.thumb && <img src={c.thumb} alt="" loading="lazy" />}
                  </span>
                  <span className="what-tile__title">{c.label}</span>
                  <span className="what-tile__blurb">{c.blurb}</span>
                  <span className="what-tile__foot">
                    <b>{String(idx + 1).padStart(2, '0')}</b>
                    <small>{count ? `${count} ${count === 1 ? 'project' : 'projects'}` : 'Soon'}</small>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
