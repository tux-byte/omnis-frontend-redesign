import { useLayoutEffect, useRef, type DependencyList, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

/** Mirrors tokens.css motion tokens. */
export const ease = { out: 'expo.out', inOut: 'power3.inOut', soft: 'power2.out' } as const
export const dur = { fast: 0.18, base: 0.42, slow: 0.9, epic: 1.6 } as const

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Scoped GSAP effect: everything created inside is reverted on unmount/deps change. */
export function useGsap<T extends HTMLElement = HTMLDivElement>(
  setup: (scope: T, reduced: boolean) => void | (() => void),
  deps: DependencyList = [],
): RefObject<T | null> {
  const ref = useRef<T>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    let cleanup: void | (() => void)
    const ctx = gsap.context(() => { cleanup = setup(el, prefersReducedMotion()) }, el)
    return () => { cleanup?.(); ctx.revert() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}

let lenis: Lenis | null = null

/** Smooth scroll only for fine pointers without reduced-motion; touch keeps native momentum. */
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

export function scrollToEl(target: string | HTMLElement) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -80 })
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export { gsap, ScrollTrigger, SplitText }
