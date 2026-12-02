export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="/" aria-label="FreelanceFolio home">
      <svg className="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect className="logo-mark-bg" x="2" y="2" width="36" height="36" rx="11" />
        <path className="logo-mark-symbol" d="M14 27V15a3 3 0 0 1 3-3h10M14 18h10" />
        <circle className="logo-mark-accent" cx="26" cy="26" r="2.5" />
      </svg>
      <span className="logo-wordmark"><span>Freelance</span><strong>Folio</strong></span>
    </a>
  );
}
