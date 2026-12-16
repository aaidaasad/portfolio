import { useState } from 'react';
import { ArrowUpRight } from 'react-bootstrap-icons';

export function EmbedViewer({ items, title }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = items[activeIdx] ?? items[0];

  if (!current) return null;

  return (
    <div className="stl-box embed-box">
      <div className="stl-box__head">
        <div>
          <span className="eyebrow">Live Interactive Preview</span>
          <h3>{current.label}</h3>
        </div>
        <div className="stl-box__actions">
          {items.map((item, idx) => (
            <button
              key={item.url}
              type="button"
              className={`pill ${idx === activeIdx ? 'is-on' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {item.label}
            </button>
          ))}
          <a
            href={current.url}
            target="_blank"
            rel="noreferrer"
            className="pill"
          >
            Open tab <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={`embed-stage ${current.mobile ? 'is-mobile' : ''}`}>
        <iframe
          key={current.url}
          src={current.url}
          title={`${title} · ${current.label}`}
          loading="lazy"
        />
      </div>
    </div>
  );
}
