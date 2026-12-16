import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, XLg } from 'react-bootstrap-icons';

export function Gallery({ images, title }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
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

  const go = (i) => {
    const n = Math.max(0, Math.min(images.length - 1, i));
    const el = track.current;
    if (!el || !el.children[n]) return;
    el.scrollTo({ left: el.children[n].offsetLeft - el.children[0].offsetLeft });
  };
  const onScroll = () => {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    if (step > 0) setIndex(atEnd ? images.length - 1 : Math.round(el.scrollLeft / step));
  };

  if (images.length === 1) {
    return (
      <div className="solo-wrap">
        <img className={`solo ${images[0].fit === 'contain' ? 'is-contain' : ''}`} src={images[0].src} alt={images[0].alt} />
      </div>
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
        {lightbox !== null && (
          <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
            <button type="button" className="round lightbox__close" aria-label="Close" onClick={() => setLightbox(null)}><XLg /></button>
            <button
              type="button"
              className="round lightbox__nav"
              aria-label="Previous photo"
              disabled={lightbox === 0}
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }}
            >
              <ChevronLeft />
            </button>
            <img src={images[lightbox].src} alt={images[lightbox].alt} onClick={(e) => e.stopPropagation()} />
            <button
              type="button"
              className="round lightbox__nav"
              aria-label="Next photo"
              disabled={lightbox === images.length - 1}
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }}
            >
              <ChevronRight />
            </button>
            <span className="lightbox__count">{lightbox + 1} of {images.length}</span>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="gallery" role="group" aria-label={`${title} images`}>
      <div className="gallery__track" ref={track} onScroll={onScroll} tabIndex="0">
        {images.map((g, idx) => (
          <img key={`${g.src}-${idx}`} src={g.src} alt={g.alt} className={g.fit === 'contain' ? 'is-contain' : ''} />
        ))}
      </div>
      <div className="gallery__bar">
        <span>{index + 1} of {images.length}</span>
        <div className="gallery__btns">
          <button type="button" className="round" aria-label="Previous image" disabled={index === 0} onClick={() => go(index - 1)}><ChevronLeft /></button>
          <button type="button" className="round" aria-label="Next image" disabled={index === images.length - 1} onClick={() => go(index + 1)}><ChevronRight /></button>
        </div>
      </div>
    </div>
  );
}
