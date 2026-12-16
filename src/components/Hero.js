import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap hero__inner">
        <div className="hero__meta">
          <span>CREATIVE PORTFOLIO</span>
          <span className="hero__rule" aria-hidden="true" />
          <span className="hero__roles">AAIDA ASAD</span>
        </div>

        <h1 className="hero__display">PORTFOLIO</h1>

        <div className="hero__center">
          <span className="eyebrow eyebrow--light">Designer · 3D Artist · Marketing Campaigns</span>
          <p className="hero__sig">Aaida Asad</p>
          <div className="hero__actions">
            <Link to="/work" className="btn btn--light">View work</Link>
            <Link to="/contact" className="btn btn--ghost">Get in touch</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
