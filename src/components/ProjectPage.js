import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronLeft } from 'react-bootstrap-icons';
import { bySlug, projects } from '../data/projects';
import { Gallery } from './Gallery';

export function ProjectPage() {
  const { slug } = useParams();
  const p = bySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (p) document.title = `${p.title}, Aaida Asad`;
  }, [p]);

  if (!p) return <Navigate to="/work" replace />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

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
          {p.link && <a className="btn" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}</a>}
        </aside>
      </div>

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
