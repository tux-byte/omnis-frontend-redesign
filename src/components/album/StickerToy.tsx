import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/motion'
import './album.css'

const StickerPeel = lazy(() => import('./vendor/StickerPeel'))
const SRC = '/assets/derived/figurinha-omnis.svg'

function canPeel() {
  if (prefersReducedMotion()) return false
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return !!gl
}

/**
 * The OMNIS foil sticker you can peel and drag around its tray (React Bits "Sticker Peel", WebGL2, holo finish).
 * Decorative: without WebGL2 or with reduced motion it is the same sticker, printed still.
 */
export function StickerToy({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (el && canPeel()) setWidth(Math.round(Math.max(96, Math.min(190, el.clientWidth * 0.5, el.clientHeight * 0.62))))
  }, [])
  const still = <img className="toy-still" src={SRC} alt="" width={300} height={400} decoding="async" />
  return (
    <div ref={ref} className={`toy ${className}`} aria-hidden="true" data-live={width > 0 || undefined}>
      {width > 0 ? (
        <Suspense fallback={still}>
          <StickerPeel imageSrc={SRC} width={width} rotate={-7} finish="holo" peelDirection={-35} peelBackHoverPct={18}
            peelBackActivePct={34} backColor="#e6dccb" lightingIntensity={0.55} shadowIntensity={0.55} bounce={0.3} />
        </Suspense>
      ) : still}
      {width > 0 && <span className="toy-hint">arraste e descole</span>}
    </div>
  )
}
