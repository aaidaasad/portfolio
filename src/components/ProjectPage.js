import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronLeft } from 'react-bootstrap-icons';
import { bySlug, projects } from '../data/projects';
import { Gallery } from './Gallery';
import { StlViewer } from './StlViewer';

export function ProjectPage() {
  const { slug } = useParams();
  const p = bySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (p) document.title = `${p.title} — Aaida Asad`;
  }, [p]);

  if (!p) return <Navigate to="/work" replace />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const actionLinks = p.links ?? (p.link ? [p.link] : []);

  return (
    <article className="project" key={slug}>
      <header className="project__head">
        <div className="wrap">
          <Link to="/work" className="back"><ChevronLeft /> All work</Link>
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
        </div>
      </header>

      <div className="project__media"><Gallery images={p.gallery} title={p.title} /></div>

      {p.metrics && p.metrics.length > 0 && (
        <div className="wrap project__metrics" aria-label="Campaign highlights">
          {p.metrics.map(([val, label]) => (
            <div className="metric" key={label}>
              <strong>{val}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="wrap project__grid">
        <div className="project__text">
          {p.description.map((d) => <p key={d}>{d}</p>)}
          {p.points && (
            <dl className="points">
              {p.points.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          )}
        </div>
        <aside>
          <dl className="facts">
            {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {actionLinks.length > 0 && (
            <div className="project__btns">
              {actionLinks.map((lnk, idx) => (
                <a
                  key={lnk.href}
                  className={`btn ${idx > 0 ? 'btn--outline' : ''}`}
                  href={lnk.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {lnk.label}
                </a>
              ))}
            </div>
          )}
        </aside>
      </div>

      {p.stl && (
        <div className="wrap project__stl">
          <StlViewer parts={p.stl.parts} lampMode={p.stl.lampMode} title={p.title} />
        </div>
      )}

      {p.video && (
        <div className="wrap project__video">
          <h2>Walkthrough</h2>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${p.video}`}
            title={`${p.title} walkthrough video`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <Link to={`/projects/${next.slug}`} className="next">
        <img src={next.cover} alt="" loading="lazy" />
        <span className="wrap"><small>Next project</small><strong>{next.title}</strong></span>
      </Link>
    </article>
  );
}
