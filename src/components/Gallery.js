import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons';

export function Gallery({ images, title }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);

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
