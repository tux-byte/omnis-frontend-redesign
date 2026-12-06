import { useEffect, useRef, useState } from 'react'
import { PhiMark } from '../brand/Brand'
import { prefersReducedMotion, ScrollTrigger } from '../../lib/motion'
import type { Agora as AgoraGL } from './agora-gl'

/**
 * Hero "Ágora". The static Φ (SVG) is the baseline and the final state for reduced motion,
 * Save-Data and no WebGL. When allowed, three.js loads after first paint and takes over (D-004).
 */
export function Agora() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [gl, setGl] = useState(false)

  useEffect(() => {
    const el = root.current, cv = canvas.current
    if (!el || !cv) return
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    if (prefersReducedMotion() || nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4 || !('WebGL2RenderingContext' in window)) return

    let api: AgoraGL | null = null
    let dead = false
    let visible = true
    const sync = () => api?.setRunning(visible && !document.hidden)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() })
    const onPtr = (e: PointerEvent) => api?.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
    let st: ScrollTrigger | undefined

    const boot = async () => {
      const { createAgora } = await import('./agora-gl')
      if (dead) return
      try {
        api = createAgora(cv, { dense: innerWidth > 900 && (navigator.hardwareConcurrency || 4) >= 8, onReady: () => setGl(true) })
      } catch { return } // no context: keep the SVG
      io.observe(el)
      document.addEventListener('visibilitychange', sync)
      if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', onPtr, { passive: true })
      st = ScrollTrigger.create({ trigger: el.parentElement, start: 'top top', end: 'bottom top', onUpdate: (s) => api?.setOpen(s.progress) })
    }
    // After first paint and idle, so the hero text stays the LCP.
    const ric = 'requestIdleCallback' in window
    const id = ric ? requestIdleCallback(() => void boot(), { timeout: 1500 }) : setTimeout(() => void boot(), 400)

    return () => {
      dead = true
      if (ric) cancelIdleCallback(id); else clearTimeout(id)
      io.disconnect(); st?.kill()
      document.removeEventListener('visibilitychange', sync)
      removeEventListener('pointermove', onPtr)
      api?.dispose()
    }
  }, [])

  return (
    <div ref={root} className="agora" data-gl={gl} aria-hidden="true">
      <PhiMark className="agora-svg" />
      <canvas ref={canvas} className="agora-gl" />
    </div>
  )
}
