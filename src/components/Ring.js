import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, PauseFill, PlayFill } from 'react-bootstrap-icons';
import { bySlug, labelsFor, ringPanels } from '../data/projects';
import { useOnScreen, useReducedMotion } from '../hooks';

const STEP = 360 / Math.max(1, ringPanels.length);
const SPEED = 4.2;

export function Ring() {
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const [ref, visible] = useOnScreen();
  const [paused, setPaused] = useState(false);
  const panels = useRef([]);
  const m = useRef({ angle: 0, target: null, velocity: 0, drag: null, moved: 0 });
  const auto = !paused && !reduced;

  useEffect(() => {
    let raf;
    let last = performance.now();
    const draw = () => {
      const { angle } = m.current;
      panels.current.forEach((el, i) => {
        if (!el) return;
        const a = ((((i * STEP + angle) % 360) + 540) % 360) - 180;
        const abs = Math.abs(a);
        const fade = Math.max(0, 1 - Math.max(0, abs - 42) / 38);
        el.style.transform = `rotateY(${-a}deg) translateZ(calc(var(--r) * -1)) scale(${0.92 + 0.08 * fade})`;
        el.style.opacity = String(fade);
        el.style.visibility = abs > 78 ? 'hidden' : 'visible';
      });
    };
    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const s = m.current;
      if (s.target !== null) {
        s.angle += (s.target - s.angle) * Math.min(1, dt * 7.5);
        if (Math.abs(s.target - s.angle) < 0.04) {
          s.angle = s.target;
          s.target = null;
        }
      } else if (!s.drag) {
        s.angle += s.velocity * dt;
        s.velocity *= Math.exp(-dt * 3.2);
        if (auto) s.angle -= SPEED * dt;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };
    draw();
    if (visible) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, auto]);

  const turn = (dir) => {
    const s = m.current;
    s.velocity = 0;
    s.target = Math.round((s.target ?? s.angle) / STEP) * STEP - dir * STEP;
  };

  const down = (e) => {
    if (e.button) return;
    const s = m.current;
    s.drag = { x: e.clientX, t: performance.now() };
    s.moved = 0;
    s.velocity = 0;
    s.target = null;
  };
  const move = (e) => {
    const s = m.current;
    if (!s.drag) return;
    const dx = e.clientX - s.drag.x;
    const now = performance.now();
    s.moved += Math.abs(dx);
    if (s.moved > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const deg = (dx / window.innerWidth) * 76;
    s.angle += deg;
    s.velocity = deg / Math.max((now - s.drag.t) / 1000, 0.008);
    s.drag = { x: e.clientX, t: now };
  };
  const up = () => {
    const s = m.current;
    if (s.drag && performance.now() - s.drag.t > 80) s.velocity = 0;
    s.velocity = Math.max(-90, Math.min(90, s.velocity));
    s.drag = null;
  };

  return (
    <section
      className="ring"
      ref={ref}
      aria-label="Featured project showcase"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') turn(-1);
        if (e.key === 'ArrowRight') turn(1);
      }}
    >
      <div className="wrap ring__head">
        <div className="ring__title">
          <span className="ring__rule" aria-hidden="true" />
          <h2>Featured Work</h2>
          <span className="ring__rule" aria-hidden="true" />
        </div>
        <div className="ring__controls">
          <button type="button" className="round" aria-label="Turn left" onClick={() => turn(-1)}><ChevronLeft /></button>
          {!reduced && (
            <button type="button" className="round" aria-label={auto ? 'Pause gallery' : 'Play gallery'} onClick={() => setPaused(!paused)}>
              {auto ? <PauseFill /> : <PlayFill />}
            </button>
          )}
          <button type="button" className="round" aria-label="Turn right" onClick={() => turn(1)}><ChevronRight /></button>
        </div>
      </div>

      <div
        className="ring__stage"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={up}
      >
        <div className="ring__drum">
          {ringPanels.map((p, i) => {
            const proj = bySlug(p.slug);
            if (!proj) return null;
            return (
              <a
                key={`${p.slug}-${i}`}
                ref={(el) => { panels.current[i] = el; }}
                className="ring__panel"
                href={`#/projects/${p.slug}`}
                draggable="false"
                aria-label={`Open ${proj.title}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (m.current.moved <= 6 || e.detail === 0) navigate(`/projects/${p.slug}`);
                }}
              >
                <span className={`ring__media ${p.contain ? 'is-contain' : ''}`}>
                  <img src={p.src} alt="" draggable="false" />
                </span>
                <span className="ring__cap">
                  <small>{labelsFor(proj)}</small>
                  <strong>{proj.title}</strong>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
