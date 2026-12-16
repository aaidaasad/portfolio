import { Link } from 'react-router-dom';
import { img } from '../data/projects';
import { skills } from '../data/site';

export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about__grid">
        <div className="about__text">
          <span className="eyebrow">About me</span>
          <h2>Hi, I’m Aaida.</h2>
          <p className="lead">
            I’m a CCIT and TCS double major at the University of Toronto Mississauga. I build games in Unity, design and 3D print products in Maya and Fusion 360, illustrate in Adobe Illustrator, and create marketing campaigns and visual identities for student organizations and tech companies.
          </p>
          <div className="skills">
            {skills.map((s, idx) => (
              <div className="skills__col" key={s.title}>
                <span className="skills__num">{String(idx + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        <figure className="about__portrait">
          <Link to="/projects/thelionwithin" className="about__frame">
            <img src={img('lion.webp')} alt="The Lion Within, a white lion with yellow eyes" />
          </Link>
          <figcaption>
            <em>The Lion Within</em>, a vector self portrait. My last name, Asad, means “lion” in Arabic.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
