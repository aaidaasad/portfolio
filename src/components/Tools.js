import { tools } from '../data/site';

export function Tools() {
  return (
    <section className="tools" aria-label="Tools and platforms I work with">
      <div className="tools__track">
        {[0, 1].map((n) => (
          <ul key={n} aria-hidden={n === 1}>
            {tools.map((t) => (
              <li key={t}>
                <span>{t}</span>
                <i className="star star--sm" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
