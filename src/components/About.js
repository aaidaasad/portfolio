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
            Currently studying Communication, Culture, Information and Technology, with a double major in Technology, Coding and Society at the University of Toronto Mississauga. I’m passionate about exploring different areas of creativity, from graphic design, branding, and marketing to UX/UI, game development, and 3D modelling. I enjoy experimenting with new ideas, picking up new skills, and bringing concepts to life through my work.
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
