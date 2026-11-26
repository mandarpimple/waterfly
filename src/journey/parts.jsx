import { useJourney } from './JourneyContext'
import { waLink } from '../data/site'

/* Empty box in a chapter's grid that the 3D bottle flies into.
 * Without WebGL it shows a real bottle photo instead. */
export function Slot({ fallback, alt = '' }) {
  return (
    <div className="slot" data-slot aria-hidden={fallback ? undefined : 'true'}>
      {fallback && <img className="slot-fallback" src={fallback} alt={alt} loading="lazy" decoding="async" />}
    </div>
  )
}

/* WhatsApp link that carries the name typed in the label studio. */
export function useWaHref() {
  const { brand } = useJourney()
  const b = brand.trim()
  return waLink(b ? `Hi Waterfly, I'd like a quote for custom bottles for ${b}.` : undefined)
}

/* Renders `text`, wrapping the first occurrence of `accent` in <em>. */
export function Accent({ text, accent }) {
  const i = accent ? text.lastIndexOf(accent) : -1
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <em>{accent}</em>
      {text.slice(i + accent.length)}
    </>
  )
}
