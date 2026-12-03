// Shows a real photo when `src` is given, otherwise a tidy placeholder box.
export default function PhotoPlaceholder({ src, alt, label, className = '' }) {
  if (src) {
    return <img className={`photo ${className}`} src={src} alt={alt || label} loading="lazy" />;
  }

  return (
    <div className={`photo photo--placeholder ${className}`} role="img" aria-label={alt || label}>
      <svg width="40" height="40" viewBox="0 0 44 44" fill="none" aria-hidden="true" focusable="false">
        <rect x="5" y="11" width="34" height="24" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="22" cy="23" r="6.5" stroke="currentColor" strokeWidth="2" />
        <path d="M15 11 L17.5 7 H26.5 L29 11" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
