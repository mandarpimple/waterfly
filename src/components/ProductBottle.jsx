import { useId } from 'react'

/* Front-facing PET bottle with a tall wrap-around label printed with the
 * customer's brand (vertical text), in the style of a product shot.
 * Works on white and on blue backgrounds.
 *  - brand:   big vertical word(s) on the label
 *  - tagline: small vertical line beside it
 *  - logoSrc: Waterfly badge at the foot of the label */

const BODY =
  'M70 72 L70 92 C70 130 24 150 24 196 L24 588 C24 612 34 626 56 630 ' +
  'Q100 636 144 630 C166 626 176 612 176 588 L176 196 C176 150 130 130 130 92 L130 72 Z'
const LABEL = 'M24 228 Q100 238 176 228 L176 566 Q100 576 24 566 Z'

export default function ProductBottle({
  brand = 'YOUR BRAND',
  tagline = 'PREMIUM DRINKING WATER',
  logoSrc = '/logo.png',
  className = '',
  style,
}) {
  const id = useId().replace(/:/g, '')
  const u = (n) => `${n}-${id}`
  const url = (n) => `url(#${u(n)})`

  return (
    <svg viewBox="0 0 200 660" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={u('glass')} x1="0" x2="1">
          <stop offset="0" stopColor="#B8C6D3" stopOpacity="0.9" />
          <stop offset="0.1" stopColor="#E9EFF4" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="0.85" stopColor="#DCE5EC" stopOpacity="0.75" />
          <stop offset="1" stopColor="#A9B9C8" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={u('label')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1677C2" />
          <stop offset="0.66" stopColor="#1677C2" />
          <stop offset="0.8" stopColor="#21A3CF" />
          <stop offset="1" stopColor="#2EC4D6" />
        </linearGradient>
        <linearGradient id={u('wrap')} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.32" />
          <stop offset="0.16" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.32" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.84" stopColor="#000" stopOpacity="0.08" />
          <stop offset="1" stopColor="#000" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={u('cap')} x1="0" x2="1">
          <stop offset="0" stopColor="#AEBBC8" />
          <stop offset="0.35" stopColor="#FFFFFF" />
          <stop offset="0.65" stopColor="#EEF2F6" />
          <stop offset="1" stopColor="#9CABBA" />
        </linearGradient>
        <linearGradient id={u('hl')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.88" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={u('body')}>
          <path d={BODY} />
        </clipPath>
        <clipPath id={u('badge')}>
          <circle cx="52" cy="540" r="11" />
        </clipPath>
        <filter id={u('soft')} x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* contact shadow */}
      <ellipse cx="100" cy="640" rx="86" ry="8" fill="#0B3F6B" opacity="0.3" filter={url('soft')} />

      {/* clear plastic */}
      <path d={BODY} fill={url('glass')} />
      <g clipPath={url('body')}>
        <g fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.4">
          <path d="M24 204 Q100 214 176 204" />
          <path d="M24 590 Q100 600 176 590" />
        </g>
        <g fill="none" stroke="#9FB2C4" strokeOpacity="0.55" strokeWidth="1.2">
          <path d="M44 624 Q62 604 82 630" />
          <path d="M84 632 Q100 606 116 632" />
          <path d="M118 630 Q138 604 156 624" />
        </g>
        <path d={BODY} fill="none" stroke="#8CA0B3" strokeOpacity="0.35" strokeWidth="6" />
      </g>

      {/* label */}
      <path d={LABEL} fill={url('label')} />
      <g fill="#fff" fontFamily="'Open Sans', sans-serif" textAnchor="middle">
        <text
          transform="translate(112 392) rotate(-90)"
          fontSize="50"
          fontWeight="800"
          letterSpacing="-1"
          textLength="270"
          lengthAdjust="spacingAndGlyphs"
        >
          {brand}
        </text>
        <text transform="translate(150 392) rotate(-90)" fontSize="9" fontWeight="600" letterSpacing="2.2" opacity="0.85">
          {tagline}
        </text>
      </g>
      {/* Waterfly badge */}
      <circle cx="52" cy="540" r="12.5" fill="#fff" />
      <image href={logoSrc} x="41" y="529" width="22" height="22" clipPath={url('badge')} preserveAspectRatio="xMidYMid slice" />
      <g fill="#fff" fontFamily="'Open Sans', sans-serif">
        <text x="70" y="536" fontSize="7" opacity="0.85" letterSpacing="0.6">
          PACKED BY
        </text>
        <text x="70" y="547" fontSize="10.5" fontWeight="800" letterSpacing="0.4">
          WATERFLY
        </text>
      </g>
      <path d={LABEL} fill={url('wrap')} />

      {/* outline + highlights */}
      <path d={BODY} fill="none" stroke="#7F93A6" strokeOpacity="0.55" strokeWidth="1.2" />
      <g fill="none" strokeLinecap="round">
        <path d="M37 210 C34 300 34 500 37 600" stroke={url('hl')} strokeWidth="5" opacity="0.75" />
        <path d="M165 214 C167 300 167 500 165 596" stroke={url('hl')} strokeWidth="2" opacity="0.6" />
        <path d="M80 104 C72 132 46 150 38 182" stroke="#fff" strokeWidth="4" opacity="0.9" />
      </g>

      {/* neck ring + cap */}
      <rect x="64" y="64" width="72" height="9" rx="3" fill={url('cap')} />
      <rect x="66" y="8" width="68" height="56" rx="6" fill={url('cap')} />
      <g stroke="#7E91A6" strokeOpacity="0.4" strokeWidth="1.3">
        {Array.from({ length: 15 }, (_, i) => (
          <line key={i} x1={72 + i * 4} y1="15" x2={72 + i * 4} y2="58" />
        ))}
      </g>
      <ellipse cx="100" cy="9" rx="34" ry="5" fill="#F7F9FB" />
      <rect x="78" y="14" width="5" height="44" rx="2.5" fill="#fff" opacity="0.9" />
    </svg>
  )
}
