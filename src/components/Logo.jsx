import { useState } from 'react'
import { site } from '../data/site'

/* Shows /public/logo.png. Until the file is added, a plain placeholder
 * circle is shown so the layout does not break. */
export default function Logo({ className = 'h-11 w-11', alt = 'Waterfly logo' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        className={`${className} inline-flex shrink-0 items-center justify-center rounded-full bg-sea text-lg font-extrabold text-white`}
        role="img"
        aria-label={alt}
      >
        W
      </span>
    )
  }

  return (
    <img
      src={site.logo}
      alt={alt}
      className={`${className} shrink-0 rounded-full object-contain`}
      onError={() => setFailed(true)}
    />
  )
}
