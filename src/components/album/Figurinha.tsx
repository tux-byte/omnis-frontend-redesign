import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { PhiMark } from '../brand/Brand'
import { Foil } from './Foil'
import './album.css'

export type Tone = 'violet' | 'cyan' | 'paper' | 'ink' | 'foil'
type Size = 's' | 'm' | 'l'

const initials = (name: string) =>
  name.replace(/[()]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

/**
 * Figurinha: a die-cut sticker. Paper border, printed number, art on a flat plate, name printed on the paper strip.
 * `foil` turns the plate into a brilliant sticker. Without `art`, the plate prints the name's initials
 * (OMNIS publishes no debater portraits, so none are invented).
 */
export function Figurinha({ n, name, note, tone = 'violet', size = 'm', tilt = 0, art, className = '' }: {
  n: string; name: string; note?: ReactNode; tone?: Tone; size?: Size; tilt?: number; art?: ReactNode; className?: string
}) {
  const plate = (
    <>
      <span className="fig-n num">{n}</span>
      <div className="fig-art">{art ?? <span className="fig-mono" aria-hidden="true">{initials(name)}</span>}</div>
    </>
  )
  return (
    <figure className={`fig ${className}`} data-tone={tone} data-size={size} style={{ '--tilt': `${tilt}deg` } as CSSProperties}>
      <div className="fig-face">
        {tone === 'foil' ? <Foil className="fig-plate">{plate}</Foil> : <div className="fig-plate">{plate}</div>}
        <figcaption className="fig-band">
          <span className="fig-name">{name}</span>
          {note && <span className="fig-note">{note}</span>}
        </figcaption>
      </div>
    </figure>
  )
}

/** Empty album slot: recessed, numbered, the owl printed in outline. With `href` it is the way in (Discord). */
export function Slot({ n, label, size = 'm', href, className = '' }: { n: string; label: ReactNode; size?: Size; href?: string; className?: string }) {
  const inner = (
    <>
      <span className="slot-n num">{n}</span>
      <PhiMark owl className="slot-mark" />
      <span className="slot-label">{label}</span>
    </>
  )
  return href ? (
    <a className={`slot ${className}`} data-size={size} href={href} target="_blank" rel="noopener noreferrer">
      {inner}<span className="sr-only"> (abre o Discord em nova aba)</span>
    </a>
  ) : (
    <div className={`slot ${className}`} data-size={size}>{inner}</div>
  )
}

const DIGITS = Array.from({ length: 10 }, (_, d) => <span key={d}>{d}</span>)

/**
 * Odometer text: every digit is a 0–9 column that rolls to its value; other characters stay printed.
 * Purely visual (aria-hidden) — callers provide the accessible text. Reference: React Bits "Counter".
 */
export function Roll({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`roll ${className}`} aria-hidden="true">
      {[...text].map((ch, i) => /\d/.test(ch) ? (
        <span key={i} className="roll-d">
          <span className="roll-col" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>{DIGITS}</span>
        </span>
      ) : <span key={i} className="roll-s">{ch}</span>)}
    </span>
  )
}

/** True once the element has been on screen (stays true). */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

/** Muted loop that only plays while visible and never under reduced motion ("lenticular" sticker art). */
export function Lenticular({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} className="fig-video" src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
}
