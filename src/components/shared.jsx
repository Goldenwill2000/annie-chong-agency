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
      aria-label={footer ? 'Adventures Agency, back to top' : 'Adventures Agency home'}
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <path d="M20 3 34 8v10c0 9-5.8 15.3-14 19C11.8 33.3 6 27 6 18V8l14-5Z" />
          <path d="m13 20 5 5 10-11" />
        </svg>
      </span>
      <span className="brand-name">
        ADVENTURES
        <small>AGENCY</small>
      </span>
    </a>
  )
}
