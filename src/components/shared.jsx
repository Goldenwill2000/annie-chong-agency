export function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20" fill="none">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

export function SectionLabel({ children, light = false }) {
  return <p className={`section-label${light ? ' section-label-light' : ''}`}>{children}</p>
}

export function Brand({ footer = false }) {
  return (
    <a
      className={`brand${footer ? ' brand-footer' : ''}`}
      href="#home"
      aria-label={footer ? 'Annie Chong Agency, back to top' : 'Annie Chong Agency home'}
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <rect width="64" height="64" rx="15" fill="currentColor" />
          <path d="M48 18.5c-3.2-3.1-7.5-4.8-12.2-4.8-10.1 0-18 7.9-18 18s7.9 18 18 18c4.7 0 9-1.7 12.2-4.8" stroke="#f4f4f1" strokeWidth="4" strokeLinecap="round" />
          <path d="M17.5 48 31 14l14.5 34M23.5 36.5h15" stroke="#d6b98b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="31" cy="14" r="2.5" fill="#f4f4f1" />
        </svg>
      </span>
      <span className="brand-name">
        ANNIE CHONG
        <small>AGENCY</small>
      </span>
    </a>
  )
}
