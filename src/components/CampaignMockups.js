export function CampaignMockups({ mockups, nested = false }) {
  if (!mockups) return null;

  const {
    phoneScreenshot,
    phoneHandle,
    phoneMeta,
    phonePosts = [],
    shortsPosts = [],
    shortsHandle,
    shortsMeta,
    shortsBadge = 'Shorts',
    shortsLabel = 'YouTube Shorts',
    laptopUrl,
    laptopScreenshot,
    laptopAlt,
  } = mockups;

  return (
    <section className={nested ? 'showcase-block' : 'case-section mockups-section'}>
      <div className={nested ? 'showcase-block__head' : 'case-section__head'}>
        <span className="eyebrow">Campaign Prototypes</span>
        {nested ? <h3>Feed &amp; Channel Showcase</h3> : <h2>Feed &amp; Channel Showcase</h2>}
        <p className="lead">
          Preview of the campaign’s social feeds and landing page presentation.
        </p>
      </div>

      <div className="mockups-grid">
        {phoneScreenshot ? (
          <div className="mockup-card mockup-card--phone">
            <div className="phone-frame" aria-label={`Instagram profile for ${phoneHandle}`}>
              <div className="phone-frame__notch" aria-hidden="true" />
              <div className="phone-frame__screen">
                <img src={phoneScreenshot} alt={`Instagram profile for ${phoneHandle}`} loading="lazy" />
              </div>
              <div className="phone-frame__home" aria-hidden="true" />
            </div>
            <span className="mockup-card__label">Instagram (@{phoneHandle})</span>
          </div>
        ) : (
          phonePosts.length > 0 && (
            <div className="mockup-card mockup-card--phone">
              <div className="phone-frame" aria-label={`Instagram feed preview for ${phoneHandle}`}>
                <div className="phone-frame__notch" aria-hidden="true" />
                <div className="phone-frame__bar">
                  <span>&lsaquo;</span>
                  <strong>@{phoneHandle}</strong>
                  <span>&bull;&bull;&bull;</span>
                </div>
                {phoneMeta && (
                  <div className="phone-frame__profile">
                    <span>{phoneMeta}</span>
                  </div>
                )}
                <div className="phone-frame__grid">
                  {phonePosts.map((p, idx) => (
                    <div className="phone-frame__cell" key={idx}>
                      <img src={p.src} alt={p.alt} loading="lazy" />
                    </div>
                  ))}
                </div>
                <div className="phone-frame__home" aria-hidden="true" />
              </div>
              <span className="mockup-card__label">Instagram (@{phoneHandle})</span>
            </div>
          )
        )}

        {shortsPosts.length > 0 && (
          <div className="mockup-card mockup-card--phone">
            <div className="phone-frame phone-frame--dark" aria-label={`${shortsLabel} for ${shortsHandle}`}>
              <div className="phone-frame__notch" aria-hidden="true" />
              <div className="phone-frame__bar">
                <span>&lsaquo;</span>
                <strong>{shortsHandle}</strong>
                <span>{shortsBadge}</span>
              </div>
              {shortsMeta && (
                <div className="phone-frame__profile phone-frame__profile--dark">
                  <span>{shortsMeta}</span>
                </div>
              )}
              <div className="phone-frame__grid">
                {shortsPosts.map((p, idx) => (
                  <div className="phone-frame__cell" key={idx}>
                    <img src={p.src} alt={p.alt} loading="lazy" />
                  </div>
                ))}
              </div>
              <div className="phone-frame__home" aria-hidden="true" />
            </div>
            <span className="mockup-card__label">{shortsLabel}</span>
          </div>
        )}

        {laptopScreenshot && (
          <div className="mockup-card mockup-card--laptop">
            <div className="laptop-frame" aria-label={laptopAlt || laptopUrl}>
              <div className="laptop-frame__screen">
                <div className="laptop-frame__chrome">
                  <span /><span /><span />
                  <small>{laptopUrl}</small>
                </div>
                <div className="laptop-frame__page">
                  <img src={laptopScreenshot} alt={laptopAlt || laptopUrl} loading="lazy" />
                </div>
              </div>
              <div className="laptop-frame__base" aria-hidden="true" />
            </div>
            <span className="mockup-card__label">{laptopUrl}</span>
          </div>
        )}
      </div>
    </section>
  );
}
