import { useEffect, useRef, type HTMLAttributes } from 'react'
import './album.css'

/**
 * Brilliant-sticker foil ("figurinha brilhante").
 * Adapted by Claude Code from "Iridescent Foil" by dqnamo on 21st.dev
 * (https://21st.dev/@dqnamo/components/iridescent-foil): same layer stack (foil, film, pearl, shine, glare)
 * and the same pointer + scroll drivers, retinted to the OMNIS axis gradient. Changes: listeners attach only
 * while the foil is on screen, and the foil stays still under prefers-reduced-motion.
 */
export function Foil({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let px = 0.5
    let py = 0.5
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
    const pct = (v: number) => `${(v * 100).toFixed(2)}%`
    const apply = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1)
      const s = el.style
      s.setProperty('--foil-shift', pct(p * 0.82 + (px - 0.5) * 0.18))
      s.setProperty('--foil-y-shift', pct(p * 0.28 + (py - 0.5) * 0.12))
      s.setProperty('--glare-x', pct(px))
      s.setProperty('--glare-y', pct(py))
      s.setProperty('--shine-angle', `${(105 + p * 80 + (px - 0.5) * 28).toFixed(1)}deg`)
      s.setProperty('--shine-opacity', (0.5 + Math.abs(px - 0.5) * 0.3 + p * 0.12).toFixed(3))
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(apply) }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      px = r.width ? clamp((e.clientX - r.left) / r.width, 0.08, 0.92) : 0.5
      py = r.height ? clamp((e.clientY - r.top) / r.height, 0.08, 0.92) : 0.5
      schedule()
    }
    let on = false
    const listen = (v: boolean) => {
      if (v === on) return
      on = v
      if (v) {
        window.addEventListener('pointermove', onMove, { passive: true })
        window.addEventListener('scroll', schedule, { passive: true })
        schedule()
      } else {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('scroll', schedule)
      }
    }
    const io = new IntersectionObserver(([e]) => listen(e.isIntersecting))
    io.observe(el)
    return () => { io.disconnect(); listen(false); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div ref={ref} className={`foil ${className}`} {...rest}>
      <span aria-hidden="true" className="foil-base" />
      <span aria-hidden="true" className="foil-film" />
      <span aria-hidden="true" className="foil-pearl" />
      <div className="foil-content">{children}</div>
      <span aria-hidden="true" className="foil-shine" />
      <span aria-hidden="true" className="foil-glare" />
    </div>
  )
}
