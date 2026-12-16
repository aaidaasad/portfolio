import { Link } from 'react-router-dom';
import { img } from '../data/projects';
import { skills } from '../data/site';

export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about__grid">
        <figure className="about__portrait">
          <Link to="/projects/thelionwithin">
            <img src={img('lion.webp')} alt="The Lion Within, a white lion with yellow eyes" />
          </Link>
          <figcaption>
            <em>The Lion Within</em> — my vector self-portrait. My last name, Asad, means “lion” in Arabic.
          </figcaption>
        </figure>
        <div className="about__text">
          <span className="eyebrow">About me</span>
          <h2>Hi, I’m Aaida, a graphic designer and 3D artist.</h2>
          <p className="lead">
            I’m a CCIT and TCS double major at the University of Toronto. I build games in Unity, model and 3D-print in Maya and Fusion 360, illustrate in Adobe Illustrator, and lead visual campaigns for campus and tech teams.
          </p>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
