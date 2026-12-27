import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'react-bootstrap-icons';
import { bySlug, categories, labelsFor, projects } from '../data/projects';
import { Gallery } from './Gallery';
import { StlViewer } from './StlViewer';
import { GlbViewer } from './GlbViewer';
import { WaterfallViewer } from './WaterfallViewer';
import { EmbedViewer } from './EmbedViewer';
import { ReelHighlights } from './ReelHighlights';
import { CampaignMockups } from './CampaignMockups';
import { OverviewStrategySection, PerformanceTakeawaysSection } from './CaseStudySections';

export function ProjectPage() {
  const { slug } = useParams();
  const p = bySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (p) document.title = `${p.title} · Aaida Asad`;
  }, [p]);

  if (!p) return <Navigate to="/work" replace />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const actionLinks = p.links ?? (p.link ? [p.link] : []);
  const primaryCatId = p.categories[0];
  const primaryCat = categories.find((c) => c.id === primaryCatId);
  const isCaseStudy = Boolean(p.caseStudy);
  const isPhotoTop = !isCaseStudy && primaryCatId === 'photography';

  const overviewSection = !isCaseStudy && (
    <div className={`wrap project__grid${isPhotoTop ? ' project__grid--photo-top' : ''}`}>
      <div className="project__text">
        <span className="eyebrow">Overview</span>
        {p.description.map((d) => <p key={d}>{d}</p>)}
        {p.points && (
          <div className="project__highlights">
            <span className="eyebrow">Key highlights</span>
            <dl className="points">
              {p.points.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        )}
      </div>

      <aside className="project__aside">
        <div className={`facts-card${isPhotoTop ? ' facts-card--highlighted' : ''}`}>
          <span className="eyebrow">Project details</span>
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
                  <span>{lnk.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );

  return (
    <article className="project" key={slug}>
      <header className="project__head">
        <div className="wrap">
          <div className="project__crumbs">
            <Link to={primaryCatId ? `/work/${primaryCatId}` : '/work'} className="back">
              <ArrowLeft aria-hidden="true" /> {primaryCat ? primaryCat.label : 'All work'}
            </Link>
            <span className="eyebrow eyebrow--light">{labelsFor(p)}</span>
          </div>
          <div className="project__headline">
            <div>
              <h1>{p.title}</h1>
              {p.subtitle && <p className="project__subtitle">{p.subtitle}</p>}
            </div>
            <p className="lead">{p.summary}</p>
          </div>
          {p.introMeta && p.introMeta.length > 0 && (
            <dl className="project__intro-meta">
              {p.introMeta.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {isCaseStudy && actionLinks.length > 0 && (
            <div className="project__head-links">
              {actionLinks.map((lnk) => (
                <a
                  key={lnk.href}
                  className="head-link-pill"
                  href={lnk.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{lnk.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {isPhotoTop && overviewSection}

      {(p.stl || p.glb?.top || p.waterfall?.top) && (
        <div className="project__media">
          <div className="wrap">
            {p.stl ? (
              <StlViewer parts={p.stl.parts} lampMode={p.stl.lampMode} title={p.title} />
            ) : p.waterfall?.top ? (
              <WaterfallViewer title={p.title} />
            ) : (
              <GlbViewer modelId={p.glb.id} models={p.glb.models} title={p.title} />
            )}
          </div>
        </div>
      )}

      {!isCaseStudy && p.gallery && p.gallery.length > 0 && !(p.glb && p.glb.hideGallery) && (
        <div className={p.stl ? 'wrap project__stl' : 'project__media'}>
          <div className={p.stl ? '' : 'wrap'}>
            <Gallery images={p.gallery} title={p.title} showCaptions={Boolean(p.showCaptions)} />
          </div>
        </div>
      )}

      {p.metrics && p.metrics.length > 0 && (
        <section className="wrap project__results" aria-label="Campaign results">
          {isCaseStudy && (
            <div className="results-head">
              <span className="eyebrow">Campaign Results</span>
            </div>
          )}
          <div className="project__metrics">
            {p.metrics.map(([val, label]) => (
              <div className="metric" key={label}>
                <strong>{val}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {!isCaseStudy && !isPhotoTop && overviewSection}

      {p.embed && (
        <div className="wrap project__stl">
          <EmbedViewer items={p.embed} title={p.title} />
        </div>
      )}

      {p.glb && !p.glb.top && (
        <div className="wrap project__stl">
          <GlbViewer modelId={p.glb.id} models={p.glb.models} title={p.title} />
        </div>
      )}

      {p.waterfall && !p.waterfall?.top && (
        <div className="wrap project__stl">
          <WaterfallViewer title={p.title} />
        </div>
      )}

      {p.video && (
        <div className="wrap project__video">
          <span className="eyebrow">Video</span>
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

      {isCaseStudy ? (
        <div className="wrap case-sections">
          <OverviewStrategySection description={p.description} strategy={p.strategy} />

          <section className="case-section showcase-section">
            <div className="case-section__head">
              <span className="eyebrow">Creative Showcase</span>
              <h2>{p.showcaseHeading || 'Campaign Creative & Channel Prototypes'}</h2>
            </div>

            {p.gallery && p.gallery.length > 0 && (
              <div className="showcase-block showcase-block--first">
                <Gallery images={p.gallery} title={p.title} showCaptions />
              </div>
            )}

            {p.reels && p.reels.length > 0 && (
              <ReelHighlights
                reels={p.reels}
                eyebrow={p.reelsEyebrow}
                heading={p.reelsHeading}
                nested
              />
            )}

            {p.mockups && <CampaignMockups mockups={p.mockups} nested />}
          </section>

          <PerformanceTakeawaysSection takeaways={p.takeaways} />
        </div>
      ) : (
        <>
          {p.reels && p.reels.length > 0 && (
            <div className="wrap case-sections">
              <ReelHighlights
                reels={p.reels}
                eyebrow={p.reelsEyebrow}
                heading={p.reelsHeading}
              />
            </div>
          )}

          {p.mockups && (
            <div className="wrap case-sections">
              <CampaignMockups mockups={p.mockups} />
            </div>
          )}

          {p.sections && p.sections.length > 0 && (
            <div className="wrap case-sections">
              {p.sections.map((sec) => (
                <section className="case-section" key={sec.heading}>
                  <div className="case-section__head">
                    <span className="eyebrow">{sec.eyebrow}</span>
                    <h2>{sec.heading}</h2>
                    {sec.intro && <p className="lead">{sec.intro}</p>}
                  </div>
                  {sec.cards && (
                    <div className="case-cards">
                      {sec.cards.map((c) => (
                        <div className="case-card" key={c.title}>
                          <small>{c.meta}</small>
                          <h3>{c.title}</h3>
                          <p>{c.copy}</p>
                          {c.cta && <span className="case-card__cta">{c.cta}</span>}
                        </div>
                      ))}
                    </div>
                  )}
                  {sec.rows && (
                    <div className="case-table-wrap">
                      <table className="case-table">
                        <thead>
                          <tr>
                            {sec.columns.map((col) => <th key={col}>{col}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.rows.map((r, ri) => (
                            <tr key={ri}>
                              {r.map((cell, ci) => <td key={ci}>{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}
        </>
      )}

      <div className="wrap next-wrap">
        <Link to={`/projects/${next.slug}`} className="next">
          <img src={next.cover} alt="" />
          <div className="next__meta">
            <small>Next project</small>
            <strong>{next.title}</strong>
          </div>
          <span className="round" aria-hidden="true"><ArrowRight /></span>
        </Link>
      </div>
    </article>
  );
}
