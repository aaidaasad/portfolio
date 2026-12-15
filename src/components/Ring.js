import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, PauseFill, PlayFill } from 'react-bootstrap-icons';
import { bySlug, ringPanels } from '../data/projects';
import { useOnScreen, useReducedMotion } from '../hooks';

const STEP = 360 / ringPanels.length;
const SPEED = 3.2; // degrees per second

// The inside of a cylinder of screens, seen from near its centre.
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
        el.style.transform = `rotateY(${-a}deg) translateZ(calc(var(--r) * -1))`;
        el.style.visibility = Math.abs(a) > 78 ? 'hidden' : 'visible';
      });
    };
    const tick = (now) => {
      const dt = Math.min(now - last, 60) / 1000;
      last = now;
      const s = m.current;
      if (s.target !== null) {
        s.angle += (s.target - s.angle) * Math.min(1, dt * 6);
        if (Math.abs(s.target - s.angle) < 0.05) { s.angle = s.target; s.target = null; }
      } else if (!s.drag) {
        s.angle += s.velocity * dt;
        s.velocity *= Math.exp(-dt * 2.5);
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
    s.moved = 0; s.velocity = 0; s.target = null;
  };
  const move = (e) => {
    const s = m.current;
    if (!s.drag) return;
    const dx = e.clientX - s.drag.x;
    const now = performance.now();
    s.moved += Math.abs(dx);
    if (s.moved > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    const deg = (dx / window.innerWidth) * 70;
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
    <section className="ring" ref={ref} aria-label="Project gallery">
      <div className="wrap ring__head">
        <h2>A look around</h2>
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
      <div className="ring__stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>
        <div className="ring__drum">
          {ringPanels.map((p, i) => (
            <a
              key={p.src}
              ref={(el) => { panels.current[i] = el; }}
              className="ring__panel"
              href={`#/projects/${p.slug}`}
              draggable="false"
              aria-label={`Open ${bySlug(p.slug).title}`}
              onClick={(e) => {
                e.preventDefault();
                if (m.current.moved <= 6 || e.detail === 0) navigate(`/projects/${p.slug}`);
              }}
            >
              <img src={p.src} alt="" draggable="false" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
