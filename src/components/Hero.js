import { Link } from 'react-router-dom';
import { img } from '../data/projects';

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap hero__inner">
        <div className="hero__meta">
          <span>CREATIVE PORTFOLIO</span>
          <i className="star" aria-hidden="true" />
          <span>GAMES · 3D MODELLING · BRANDING · CAMPAIGNS</span>
        </div>

        <h1 className="hero__display">
          PORTF<span className="hero__o">O<i className="star star--o" aria-hidden="true" /></span>LIO
        </h1>

        <div className="hero__split">
          <div className="hero__copy">
            <span className="eyebrow">Designer · 3D Artist · Creative Director</span>
            <p className="hero__lead">
              I design playable worlds in Unity, sculpt functional 3D prints, illustrate expressive brand stories, and run campus &amp; tech marketing campaigns.
            </p>
            <p className="hero__sig">Aaida Asad</p>
            <p className="hero__loc">University of Toronto Mississauga · CCIT &amp; TCS</p>
            <div className="hero__actions">
              <Link to="/work" className="btn">Explore work</Link>
              <Link to="/contact" className="btn btn--outline">Get in touch</Link>
            </div>
          </div>

          <figure className="hero__medallion">
            <Link to="/projects/eternalroses" className="hero__disc" aria-label="View Eternal Roses artwork">
              <img src={img('roses.webp')} alt="Eternal Roses vector illustration by Aaida Asad" />
            </Link>
            <figcaption>Eternal Roses — Adobe Illustrator</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
