import { useId, type SVGProps } from 'react'
import { AXIS_STOPS, BEAM_D, LETTERS_D, REG_D } from './paths'

/** Shared coordinate space (traced from the official logo). */
const RING = { cx: 325.5, cy: 431, r: 139.5, sw: 23 }

function AxisGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="259" x2="0" y2="599">
      {AXIS_STOPS.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
    </linearGradient>
  )
}

type MarkProps = SVGProps<SVGSVGElement> & { title?: string; owl?: boolean }

/** Φ — the ring (community) crossed by the axis (a voice). Parts expose classes for animation: .phi-ring .phi-beam .phi-owl */
export function PhiMark({ title, owl = false, ...rest }: MarkProps) {
  const g = useId()
  return (
    <svg viewBox="160 250 331 356" aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} {...rest}>
      {title && <title>{title}</title>}
      <defs><AxisGradient id={g} /></defs>
      <circle className="phi-ring" cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke="currentColor" strokeWidth={RING.sw} pathLength={1} />
      {owl && <Owl gradientId={g} />}
      <path className="phi-beam" fill={`url(#${g})`} d={BEAM_D} />
    </svg>
  )
}

/** Full OMNIS® wordmark. 3 kB vector replacing the 1.3 MB animated WebP. */
export function Wordmark({ title = 'OMNIS', ...rest }: SVGProps<SVGSVGElement> & { title?: string }) {
  const g = useId()
  return (
    <svg viewBox="170 250 1275 356" role="img" {...rest}>
      <title>{title}</title>
      <defs><AxisGradient id={g} /></defs>
      <circle className="phi-ring" cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke="currentColor" strokeWidth={RING.sw} pathLength={1} />
      <path className="phi-beam" fill={`url(#${g})`} d={BEAM_D} />
      <path className="wm-letters" fill="currentColor" fillRule="evenodd" d={LETTERS_D} />
      <path className="wm-reg" fill="currentColor" fillRule="evenodd" d={REG_D} />
    </svg>
  )
}

/**
 * Owl of Minerva, as revealed inside the ring in the official logo animation.
 * Redrawn by Claude Code for the demo — replace with the official vector when available.
 */
export function Owl({ gradientId }: { gradientId: string }) {
  return (
    <g className="phi-owl" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path stroke="currentColor" strokeWidth={8} pathLength={1}
        d="M325.5 340C373 340 404 362 410 398C416 436 404 478 380 506C364 524 345 532 325.5 532C306 532 287 524 271 506C247 478 235 436 241 398C247 362 278 340 325.5 340Z" />
      <path stroke={`url(#${gradientId})`} strokeWidth={10} pathLength={1}
        d="M325.5 372C305 356 270 362 266 396C262 432 286 470 325.5 502C365 470 389 432 385 396C381 362 346 356 325.5 372ZM325.5 372V404" />
      <path stroke="currentColor" strokeWidth={6} pathLength={1} d="M283 413Q296 401 309 413M342 413Q355 401 368 413M313 430L325.5 458L338 430" />
      <circle cx="296" cy="424" r="5.5" fill="currentColor" />
      <circle cx="355" cy="424" r="5.5" fill="currentColor" />
    </g>
  )
}
