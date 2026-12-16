export function Wordmark({ className = '' }) {
  return (
    <svg
      className={`wordmark ${className}`}
      viewBox="0 0 76 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 42L24 6L40 42"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 29.5H33.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M36 42L52 6L68 42"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42.5 29.5H61.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 42L44 15L56 42"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M5 42H12M37 42H43M64 42H71" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
