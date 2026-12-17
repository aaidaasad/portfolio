import { useEffect, useState } from 'react';
import { ArrowUpRight, PlayFill, X } from 'react-bootstrap-icons';

export function ReelHighlights({ reels, heading = 'Reel Highlights', eyebrow = 'Instagram Reels', nested = false }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  if (!reels || reels.length === 0) return null;

  const embedSrc = (r) =>
    r.youtubeId
      ? `https://www.youtube-nocookie.com/embed/${r.youtubeId}?autoplay=1`
      : `https://www.instagram.com/reel/${r.id}/embed/`;

  const openLabel = (r) => (r.youtubeId ? 'Open on YouTube' : 'Open on Instagram');

  return (
    <section className={nested ? 'showcase-block' : 'case-section reels-section'}>
      <div className={nested ? 'showcase-block__head' : 'case-section__head'}>
        <span className="eyebrow">{eyebrow}</span>
        {nested ? <h3>{heading}</h3> : <h2>{heading}</h2>}
      </div>

      <div className="reels-grid">
        {reels.map((r) => (
          <button
            type="button"
            className="reel-card"
            key={r.id || r.youtubeId}
            onClick={() => setActive(r)}
            aria-label={`Play video: ${r.caption} (${r.views})`}
          >
            <div className="reel-card__frame">
              <img src={r.thumb} alt={r.caption} loading="lazy" />
              <span className="reel-card__play" aria-hidden="true">
                <PlayFill />
              </span>
            </div>
            <strong className="reel-card__views">{r.views}</strong>
            <span className="reel-card__caption">{r.caption}</span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="reel-modal"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setActive(null)}
        >
          <div className="reel-modal__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="reel-modal__close"
              onClick={() => setActive(null)}
              aria-label="Close video"
            >
              <X aria-hidden="true" />
            </button>
            <iframe
              className="reel-modal__frame"
              src={embedSrc(active)}
              title={active.caption}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            <div className="reel-modal__foot">
              <div>
                <strong>{active.views}</strong>
                <span>{active.caption}</span>
              </div>
              <a
                className="btn btn--outline"
                href={active.url}
                target="_blank"
                rel="noreferrer"
              >
                <span>{openLabel(active)}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
