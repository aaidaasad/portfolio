const platforms = [
  {
    name: 'Canva',
    render: (
      <span className="plat-word plat-word--script">Canva</span>
    ),
  },
  {
    name: 'Meta',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 28 18" className="plat-icon" aria-hidden="true">
          <path d="M4.2 14.5C2 14.5 1 12.6 1 10.2 1 6.4 3.8 3 6.8 3c2.4 0 4.3 2 7.2 6.2C16.9 5 18.8 3 21.2 3 24.2 3 27 6.4 27 10.2c0 2.4-1 4.3-3.2 4.3-2 0-3.5-1.5-5.8-4.7l-1.5-2.1-1.5 2.1c-2.3 3.2-3.8 4.7-5.8 4.7Z" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
        </svg>
        <span className="plat-word">Meta</span>
      </span>
    ),
  },
  {
    name: 'Google Analytics',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <rect x="3" y="14" width="4" height="7" rx="2" fill="currentColor" opacity="0.55" />
          <rect x="10" y="9" width="4" height="12" rx="2" fill="currentColor" opacity="0.8" />
          <rect x="17" y="3" width="4" height="18" rx="2" fill="currentColor" />
        </svg>
        <span className="plat-stack">
          <small>Google</small>
          <span>Analytics</span>
        </span>
      </span>
    ),
  },
  {
    name: 'HubSpot',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <circle cx="15" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="7" cy="17" r="2.2" fill="currentColor" />
          <circle cx="19" cy="17" r="2" fill="currentColor" />
          <path d="M15 3v3M12.6 10.8l-4 4.5M17.2 11l1.4 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
        <span className="plat-word">HubSpot</span>
      </span>
    ),
  },
  {
    name: 'CapCut',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <path d="M4 7l16 10M20 7L4 17M4 7h12M4 17h12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
        <span className="plat-word">CapCut</span>
      </span>
    ),
  },
  {
    name: 'Adobe Illustrator',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">Ai</span>
        <span className="plat-word">Illustrator</span>
      </span>
    ),
  },
  {
    name: 'Adobe Photoshop',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">Ps</span>
        <span className="plat-word">Photoshop</span>
      </span>
    ),
  },
  {
    name: 'Adobe InDesign',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">Id</span>
        <span className="plat-word">InDesign</span>
      </span>
    ),
  },
  {
    name: 'Adobe Premiere Pro',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">Pr</span>
        <span className="plat-word">Premiere Pro</span>
      </span>
    ),
  },
  {
    name: 'Figma',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <rect x="6" y="2.5" width="6" height="6.3" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <rect x="12" y="2.5" width="6" height="6.3" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <rect x="6" y="8.8" width="6" height="6.3" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="15" cy="12" r="3.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 15.1h3v3.2a3 3 0 1 1-3-3.2Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <span className="plat-word">Figma</span>
      </span>
    ),
  },
  {
    name: 'Autodesk Maya',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <path d="M4 19V5l8 7 8-7v14l-4-3v-5l-4 3.5L8 11v5l-4 3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        <span className="plat-word">Maya</span>
      </span>
    ),
  },
  {
    name: 'Fusion 360',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 12V3M12 12l8 4.5M12 12L4 16.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="plat-word">Fusion 360</span>
      </span>
    ),
  },
  {
    name: 'Bambu Studio',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <rect x="5" y="4" width="5.5" height="16" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13.5" y="4" width="5.5" height="16" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5 11l5.5-2M13.5 14l5.5-2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <span className="plat-word">Bambu Studio</span>
      </span>
    ),
  },
  {
    name: 'Unity',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <path d="M12 2.5l8 4.5v9L12 20.5 4 16V7l8-4.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 12l7.5-4.3M12 12l-7.5-4.3M12 12v8.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <span className="plat-word">Unity</span>
      </span>
    ),
  },
  {
    name: 'C#',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">C#</span>
        <span className="plat-word">C# Scripting</span>
      </span>
    ),
  },
  {
    name: 'TyranoBuilder',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">TB</span>
        <span className="plat-word">TyranoBuilder</span>
      </span>
    ),
  },
  {
    name: 'Git',
    render: (
      <span className="plat-lockup">
        <svg viewBox="0 0 24 24" className="plat-icon" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="7" cy="18" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17" cy="12" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 8.2v7.6M9 7l6 3.8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <span className="plat-word">Git</span>
      </span>
    ),
  },
  {
    name: 'LinkedIn',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">in</span>
        <span className="plat-word">LinkedIn</span>
      </span>
    ),
  },
  {
    name: 'Notion',
    render: (
      <span className="plat-lockup">
        <span className="plat-badge">N</span>
        <span className="plat-word">Notion</span>
      </span>
    ),
  },
  {
    name: 'Social Channels',
    render: (
      <span className="plat-socials" title="Instagram, LinkedIn, YouTube, TikTok, X">
        <svg viewBox="0 0 24 24" className="plat-mini" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 24 24" className="plat-mini" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8 10.5v6M8 7.5v.5M12 16.5v-4a2 2 0 0 1 4 0v4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 24 24" className="plat-mini" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <polygon points="10,9 16,12 10,15" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 24 24" className="plat-mini" aria-hidden="true">
          <path d="M14 4v10.5a3.5 3.5 0 1 1-2.5-3.3V8a6.5 6.5 0 0 0 5.5 2V6.8A4.2 4.2 0 0 1 14 4Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 24 24" className="plat-mini" aria-hidden="true">
          <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    ),
  },
];

export function Platforms() {
  return (
    <section className="platforms" aria-label="Platforms and tools">
      <div className="wrap">
        <span className="eyebrow eyebrow--light">Platforms &amp; Tools</span>
        <div className="platforms__grid">
          {platforms.map((p) => (
            <div className="platforms__item" key={p.name} aria-label={p.name}>
              {p.render}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
