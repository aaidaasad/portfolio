export function StrategySection({ strategy, timeline }) {
  if (!strategy && !timeline) return null;

  const pillars = [
    strategy?.audience && { label: 'Target Audience', copy: strategy.audience },
    strategy?.objectives && { label: 'Marketing Objectives', copy: strategy.objectives },
    strategy?.creative && { label: 'Content & Creative Strategy', copy: strategy.creative },
    strategy?.platforms && { label: 'Platform Strategy', copy: strategy.platforms },
  ].filter(Boolean);

  return (
    <section className="case-section">
      <div className="case-section__head">
        <span className="eyebrow">Strategy &amp; Execution</span>
        <h2>How the Campaign Was Planned &amp; Run</h2>
        {strategy?.intro && <p className="lead">{strategy.intro}</p>}
      </div>

      {pillars.length > 0 && (
        <div className="strategy-grid">
          {pillars.map((item) => (
            <div className="strategy-item" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.copy}</p>
            </div>
          ))}
        </div>
      )}

      {timeline && timeline.cards && timeline.cards.length > 0 && (
        <div className="timeline-wrap">
          <span className="eyebrow">{timeline.eyebrow || 'Execution Rollout'}</span>
          {timeline.heading && <h3 className="timeline-title">{timeline.heading}</h3>}
          {timeline.intro && <p className="timeline-intro">{timeline.intro}</p>}
          <div className="timeline-grid">
            {timeline.cards.map((c, idx) => (
              <div className="timeline-step" key={c.title}>
                <span className="timeline-step__num">{String(idx + 1).padStart(2, '0')}</span>
                <small>{c.meta}</small>
                <h4>{c.title}</h4>
                <p>{c.copy}</p>
                {c.cta && <span className="case-card__cta">{c.cta}</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function AnalyticsSection({ analytics }) {
  if (!analytics) return null;

  return (
    <section className="case-section">
      <div className="case-section__head">
        <span className="eyebrow">Performance &amp; Analytics</span>
        <h2>{analytics.heading || 'What the Results Showed'}</h2>
        {analytics.intro && <p className="lead">{analytics.intro}</p>}
      </div>

      {analytics.insights && analytics.insights.length > 0 && (
        <ol className="insights-list">
          {analytics.insights.map(([title, copy]) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      )}

      {analytics.rows && analytics.rows.length > 0 && (
        <div className="case-table-wrap">
          <table className="case-table">
            <thead>
              <tr>
                {analytics.columns.map((col) => <th key={col}>{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {analytics.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((cell, ci) => <td key={ci}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export function OutcomesSection({ outcomes }) {
  if (!outcomes) return null;

  return (
    <section className="case-section">
      <div className="outcomes-box">
        <div className="outcomes-box__main">
          <span className="eyebrow">Outcomes &amp; Key Takeaways</span>
          <h2>{outcomes.heading || 'Campaign Impact & Lessons'}</h2>
          <p className="outcomes-box__lead">{outcomes.summary}</p>
        </div>

        {outcomes.points && outcomes.points.length > 0 && (
          <ul className="outcomes-list">
            {outcomes.points.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
