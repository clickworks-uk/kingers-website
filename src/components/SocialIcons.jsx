/**
 * Lucide dropped its brand glyphs, so the three social marks are drawn here
 * with the same 24-grid and stroke language as the rest of the icon set.
 */
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function InstagramMark(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function YoutubeMark(props) {
  return (
    <svg {...base} {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10.5 9.2 15 12l-4.5 2.8z" />
    </svg>
  )
}

export function FacebookMark(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M15 8h-1.6A1.9 1.9 0 0 0 11.5 10v11M9.3 13h4.4" />
    </svg>
  )
}
