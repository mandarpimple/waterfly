/* Drawn water splashes. Ribbons are tapered shapes generated along cubic
 * curves; droplets are scattered with a fixed seed so every render matches. */

function point([p0, p1, p2, p3], t) {
  const u = 1 - t
  const a = u * u * u
  const b = 3 * u * u * t
  const c = 3 * u * t * t
  const d = t * t * t
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]
}

function tangent([p0, p1, p2, p3], t) {
  const u = 1 - t
  return [
    3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]),
    3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]),
  ]
}

/* Tapered ribbon along a cubic curve: thin at both ends, widest past the middle. */
export function ribbon(curve, width, steps = 32) {
  const left = []
  const right = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const [x, y] = point(curve, t)
    const [dx, dy] = tangent(curve, t)
    const len = Math.hypot(dx, dy) || 1
    const w = (width / 2) * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.9)
    left.push(`${(x - (dy / len) * w).toFixed(1)} ${(y + (dx / len) * w).toFixed(1)}`)
    right.push(`${(x + (dy / len) * w).toFixed(1)} ${(y - (dx / len) * w).toFixed(1)}`)
  }
  return `M${left.join(' L')} L${right.reverse().join(' L')} Z`
}

function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const TONES = {
  blue: { main: '#1677C2', light: '#5FB0E6', shine: '#FFFFFF' },
  white: { main: '#FFFFFF', light: '#CFE6F7', shine: '#FFFFFF' },
}

function Drops({ cx, cy, count, minR, maxR, seed, tone, spreadX = 1, spreadY = 1, minDist = 40, sector }) {
  const rand = rng(seed)
  const c = TONES[tone]
  const drops = []
  for (let i = 0; i < count; i++) {
    const [a0, a1] = sector ?? [0, Math.PI * 2]
    const ang = a0 + rand() * (a1 - a0)
    const dist = minDist + Math.pow(rand(), 0.75) * (maxR - minDist)
    const x = cx + Math.cos(ang) * dist * spreadX
    const y = cy + Math.sin(ang) * dist * spreadY
    const r = Math.max(0.8, minR * (1 - dist / maxR) * (0.4 + rand()))
    const stretch = 1 + rand() * 1.6
    drops.push(
      <ellipse
        key={i}
        cx={x.toFixed(1)}
        cy={y.toFixed(1)}
        rx={(r * stretch).toFixed(2)}
        ry={r.toFixed(2)}
        transform={`rotate(${((ang * 180) / Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`}
        fill={rand() > 0.35 ? c.main : c.light}
        opacity={(0.55 + rand() * 0.45).toFixed(2)}
      />,
    )
  }
  return <g>{drops}</g>
}

/* Water thrown off one side of a bottle (the bottle sits at x = 400, the right edge).
 * Curling sheets of different sizes plus a spray of drops, all heading left.
 * Mirror it with CSS (-scale-x-100) for the other side. viewBox 400x500. */
const BURST = [
  [[[400, 380], [300, 410], [190, 360], [230, 270]], 38],
  [[[400, 330], [330, 300], [250, 330], [210, 250]], 18],
  [[[400, 420], [320, 470], [180, 460], [120, 400]], 26],
  [[[400, 270], [350, 220], [290, 230], [260, 170]], 14],
  [[[400, 440], [300, 500], [120, 500], [40, 450]], 14],
  [[[400, 360], [340, 360], [300, 320], [320, 290]], 12],
  [[[400, 300], [300, 260], [180, 280], [140, 220]], 9],
  [[[400, 400], [280, 420], [140, 380], [90, 320]], 8],
]

/* Fine, randomly curled streaks thrown off the bottle: this is what makes the
 * burst read as liquid rather than as a few clean shapes. */
function streaks(seed, count) {
  const rand = rng(seed)
  const out = []
  for (let i = 0; i < count; i++) {
    const y0 = 290 + rand() * 170
    const ang = Math.PI * (0.78 + rand() * 0.42) // heading left, a little up or down
    const len = 110 + rand() * 230
    const curl = (rand() - 0.5) * 160
    const ex = 400 + Math.cos(ang) * len
    const ey = y0 + Math.sin(ang) * len
    out.push([
      [
        [400, y0],
        [400 - len * 0.35, y0 + curl * 0.2],
        [ex + len * 0.2, ey - curl],
        [ex, ey],
      ],
      1.5 + rand() * 5,
      0.35 + rand() * 0.5,
    ])
  }
  return out
}

export function SplashBurst({ tone = 'blue', seed = 3, className = '', style }) {
  const c = TONES[tone]
  return (
    <svg viewBox="0 0 400 500" className={className} style={style} aria-hidden="true">
      {BURST.map(([curve, w], i) => (
        <path key={i} d={ribbon(curve, w)} fill={i % 3 === 1 ? c.light : c.main} opacity={0.22 + (i % 4) * 0.1} />
      ))}
      {streaks(seed + 100, 26).map(([curve, w, o], i) => (
        <path key={`t${i}`} d={ribbon(curve, w, 24)} fill={i % 2 ? c.light : c.main} opacity={o} />
      ))}
      {BURST.slice(0, 3).map(([curve, w], i) => (
        <path key={`s${i}`} d={ribbon(curve, w * 0.22)} fill={c.shine} opacity="0.75" transform="translate(-3 -3)" />
      ))}
      <Drops cx={400} cy={360} count={130} minR={5} maxR={340} minDist={60} seed={seed} tone={tone} spreadY={0.8} sector={[Math.PI * 0.62, Math.PI * 1.35]} />
    </svg>
  )
}

/* Long horizontal wave, for the foot of a section. viewBox 1200x320. */
const WAVE = [
  [[[-40, 300], [260, 160], [520, 340], [820, 210]], 70],
  [[[380, 300], [640, 170], [900, 300], [1240, 120]], 60],
  [[[-40, 250], [220, 200], [440, 290], [700, 240]], 26],
  [[[700, 260], [880, 190], [1040, 250], [1240, 170]], 24],
  [[[180, 290], [360, 200], [520, 250], [600, 180]], 14],
  [[[860, 240], [960, 160], [1080, 160], [1180, 80]], 12],
]

export function SplashWave({ tone = 'blue', seed = 7, className = '', style }) {
  const c = TONES[tone]
  return (
    <svg viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" className={className} style={style} aria-hidden="true">
      {WAVE.map(([curve, w], i) => (
        <path key={i} d={ribbon(curve, w, 48)} fill={i % 2 ? c.light : c.main} opacity={0.35 + (i % 3) * 0.18} />
      ))}
      {WAVE.slice(0, 2).map(([curve, w], i) => (
        <path key={`s${i}`} d={ribbon(curve, w * 0.18, 48)} fill={c.shine} opacity="0.8" transform="translate(0 -6)" />
      ))}
      <Drops cx={620} cy={260} count={70} minR={5} maxR={520} minDist={60} seed={seed} tone={tone} spreadX={1.1} spreadY={0.35} sector={[Math.PI, Math.PI * 2]} />
    </svg>
  )
}

/* Small decorative spray for section corners. */
export function SplashSpray({ tone = 'white', seed = 11, className = '', style }) {
  return (
    <svg viewBox="0 0 300 300" className={className} style={style} aria-hidden="true">
      <path d={ribbon([[40, 260], [90, 180], [180, 170], [250, 80]], 16)} fill={TONES[tone].main} opacity="0.45" />
      <path d={ribbon([[60, 280], [140, 220], [210, 230], [290, 170]], 10)} fill={TONES[tone].light} opacity="0.5" />
      <Drops cx={150} cy={190} count={50} minR={4} maxR={150} minDist={10} seed={seed} tone={tone} />
    </svg>
  )
}
