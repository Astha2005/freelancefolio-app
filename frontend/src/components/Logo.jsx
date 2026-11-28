export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="/" aria-label="FreelanceFolio home">
      <span className="logo-mark">F<span>•</span></span>
      <span>FreelanceFolio</span>
    </a>
  );
}
