import { contact } from '../data/siteData.js'

function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`} aria-label={contact.brand}>
      <svg
        className="logo-mark"
        viewBox="0 0 48 48"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="luzva-gradient" x1="8" y1="6" x2="40" y2="42">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="48%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="#0c1222" />
        <path
          d="M15 12v23h18"
          fill="none"
          stroke="url(#luzva-gradient)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5"
        />
        <path
          d="M33 12H21l12 12H20"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        />
      </svg>
      <span className="logo-text">{contact.brand}</span>
    </span>
  )
}

export default Logo
