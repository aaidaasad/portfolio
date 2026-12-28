import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, XLg } from 'react-bootstrap-icons';

function gridColumnsFor(count) {
  if (count === 2) return 2;
  if (count === 3 || count === 5 || count === 6 || count === 9) return 3;
  return 4;
}

export function Gallery({ images, title, showCaptions = false }) {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (lightbox === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') setLightbox((v) => (v > 0 ? v - 1 : v));
      if (e.key === 'ArrowRight') setLightbox((v) => (v < images.length - 1 ? v + 1 : v));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, images.length]);

  const lightboxEl = lightbox !== null && (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={() => setLightbox(null)}>
      <button type="button" className="round lightbox__close" aria-label="Close" onClick={() => setLightbox(null)}><XLg /></button>
      {images.length > 1 && (
        <button
          type="button"
          className="round lightbox__nav"
          aria-label="Previous image"
          disabled={lightbox === 0}
          onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }}
        >
          <ChevronLeft />
        </button>
      )}
      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <img
          src={images[lightbox].src}
          alt={images[lightbox].alt}
          className={images[lightbox].fit === 'contain' ? 'is-contain' : ''}
        />
        {showCaptions && (images[lightbox]?.caption || images[lightbox]?.alt) && (
          <p className="lightbox__caption">{images[lightbox].caption || images[lightbox].alt}</p>
        )}
      </div>
      {images.length > 1 && (
        <button
          type="button"
          className="round lightbox__nav"
          aria-label="Next image"
          disabled={lightbox === images.length - 1}
          onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }}
        >
          <ChevronRight />
        </button>
      )}
      {images.length > 1 && (
        <span className="lightbox__count">{lightbox + 1} of {images.length}</span>
      )}
    </div>
  );

  if (images.length === 1) {
    return (
      <>
        <div className="solo-wrap">
          <button
            type="button"
            className="solo-btn"
            onClick={() => setLightbox(0)}
            aria-label={`View ${title} full screen`}
          >
            <img className={`solo ${images[0].fit === 'contain' ? 'is-contain' : ''}`} src={images[0].src} alt={images[0].alt} />
          </button>
          <span className="solo-hint">Click image to view full screen</span>
        </div>
        {lightboxEl}
      </>
    );
  }

  if (images.length > 10) {
    return (
      <>
        <div className="photo-grid" role="group" aria-label={`${title} photo gallery`}>
          {images.map((g, idx) => (
            <button
              type="button"
              key={`${g.src}-${idx}`}
              className="photo-grid__item"
              onClick={() => setLightbox(idx)}
              aria-label={`View photo ${idx + 1} of ${images.length}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
            </button>
          ))}
        </div>
        {lightboxEl}
      </>
    );
  }

  const cols = gridColumnsFor(images.length);

  return (
    <>
      <div
        className={`gallery-grid gallery-grid--${cols}`}
        role="group"
        aria-label={`${title} images`}
      >
        {images.map((g, idx) => (
          <button
            type="button"
            key={`${g.src}-${idx}`}
            className="gallery-grid__item"
            onClick={() => setLightbox(idx)}
            aria-label={`View image ${idx + 1} of ${images.length} full screen`}
          >
            <span className={`gallery-grid__media ${g.fit === 'contain' ? 'is-contain' : ''}`}>
              <img src={g.src} alt={g.alt} />
            </span>
            {showCaptions && (g.caption || g.alt) && (
              <span className="gallery-grid__caption">{g.caption || g.alt}</span>
            )}
          </button>
        ))}
      </div>
      {lightboxEl}
    </>
  );
}
