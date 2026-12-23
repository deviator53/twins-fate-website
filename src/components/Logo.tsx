import type { Media } from '@/payload-types'

/**
 * Shows the uploaded logo (Admin → Site Settings → Logo) when there is one,
 * otherwise a simple built-in house mark so the layout never looks empty.
 */
export function Logo({ logo, compact = false }: { logo?: number | Media | null; compact?: boolean }) {
  if (logo && typeof logo === 'object' && logo.url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo.url} alt={logo.alt || 'Logo'} className={compact ? 'logo-img logo-img-sm' : 'logo-img'} />
  }
  return (
    <span className={compact ? 'logo-mark logo-mark-sm' : 'logo-mark'} aria-label="Twins-Fate Concept Limited">
      <svg viewBox="0 0 48 40" width="44" height="36" aria-hidden="true">
        <path d="M24 2 2 20h7v18h30V20h7L24 2z" fill="#2b6fd4" />
        <path d="M24 2 2 20h7L24 8l15 12h7L24 2z" fill="#0b3d8a" />
        <rect x="19" y="17" width="4" height="4" fill="#fff" />
        <rect x="25" y="17" width="4" height="4" fill="#fff" />
        <rect x="19" y="23" width="4" height="4" fill="#fff" />
        <rect x="25" y="23" width="4" height="4" fill="#fff" />
      </svg>
      <span className="logo-text">TWINS-FATE</span>
      <span className="logo-sub">CONCEPT LIMITED</span>
    </span>
  )
}
