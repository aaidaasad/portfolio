export function OverviewStrategySection({ description, strategy }) {
  const hasOverview = description && description.length > 0;
  const strategyNotes = [
    strategy?.audience && ['Audience & Objective', strategy.audience],
    strategy?.creative && ['Creative Direction', strategy.creative],
    strategy?.platforms && ['Channel Strategy', strategy.platforms],
    strategy?.cadence && ['Execution Cadence', strategy.cadence],
  ].filter(Boolean);

  if (!hasOverview && strategyNotes.length === 0) return null;

  return (
    <section className="case-section">
      <div className="case-section__head">
        <span className="eyebrow">Overview &amp; Strategy</span>
        <h2>{strategy?.heading || 'Approach & Creative Direction'}</h2>
      </div>

      <div className="overview-strategy">
        {hasOverview && (
          <div className="overview-strategy__lead">
            {description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}

        {strategyNotes.length > 0 && (
          <dl className="strategy-notes">
            {strategyNotes.map(([label, copy]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{copy}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export function PerformanceTakeawaysSection({ takeaways }) {
  if (!takeaways) return null;

  return (
    <section className="case-section">
      <div className="takeaways-head">
        <div>
          <span className="eyebrow">Performance &amp; Key Takeaways</span>
          <h2>{takeaways.heading || 'What Worked & Campaign Outcomes'}</h2>
        </div>
        {takeaways.summary && <p className="takeaways-head__copy">{takeaways.summary}</p>}
      </div>

      {takeaways.insights && takeaways.insights.length > 0 && (
        <ol className="insights-list">
          {takeaways.insights.map(([title, copy]) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      )}

      {takeaways.rows && takeaways.rows.length > 0 && (
        <div className="case-table-wrap">
          <table className="case-table">
            <thead>
              <tr>
                {takeaways.columns.map((col) => <th key={col}>{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {takeaways.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
