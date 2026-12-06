/**
 * Ágora — WebGL Φ: a ring of particles (the community) crossed by an axis of light (a voice).
 * Loaded on demand (D-004). Pure three.js, one draw call.
 */
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Group, PerspectiveCamera, Points, Scene, ShaderMaterial, WebGLRenderer,
} from 'three'

const vert = /* glsl */ `
uniform float uTime, uIntro, uOpen, uPR, uSize;
attribute float aA, aOff, aSeed, aKind;
varying float vAlpha;
varying vec3 vColor;

vec3 axis(float t) { // 0 = top (violet) .. 1 = bottom (cyan) — official stops
  vec3 c0 = vec3(.855,.294,.988), c1 = vec3(.796,.486,.992), c2 = vec3(.647,.765,.996),
       c3 = vec3(.522,.914,.992), c4 = vec3(.376,.89,.886), c5 = vec3(0.,.878,.969);
  if (t < .2) return mix(c0, c1, t / .2);
  if (t < .4) return mix(c1, c2, (t - .2) / .2);
  if (t < .5) return mix(c2, c3, (t - .4) / .1);
  if (t < .8) return mix(c3, c4, (t - .5) / .3);
  return mix(c4, c5, (t - .8) / .2);
}
float ease(float x) { return x < .5 ? 4.*x*x*x : 1. - pow(-2.*x + 2., 3.) / 2.; }

void main() {
  vec3 p;
  float k = ease(clamp(uIntro * 1.35 - aSeed * .35, 0., 1.));
  if (aKind < .5) {
    float th = aA + uTime * (.018 + aSeed * .02);
    float spread = .045 + uOpen * 1.1;
    float r = 1. + aOff * spread;
    p = vec3(cos(th) * r, sin(th) * r, (aSeed - .5) * (.1 + uOpen * 1.8));
    vec3 scattered = normalize(vec3(sin(aSeed * 91.7), cos(aSeed * 53.3), sin(aSeed * 17.1 + 1.))) * (2.2 + aSeed * 2.6);
    p = mix(scattered, p, k);
    vColor = mix(vec3(.94), axis(.5 - sin(th) * .5), .22 + uOpen * .5);
    float tw = .55 + .45 * sin(uTime * (1. + aSeed * 2.) + aSeed * 60.);
    vAlpha = (.38 + .3 * tw) * k * (1. - uOpen * .55);
  } else {
    float y = aA;
    p = vec3(aOff * (.022 + uOpen * .05), y * k * (1. + uOpen * .35), (aSeed - .5) * .03);
    p.y += sin(uTime * .7 + aSeed * 30.) * .004;
    vColor = axis(.5 - y / 2.44);
    vAlpha = .85 * k;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPR * (aKind > .5 ? 1.25 : 1.) * (.55 + aSeed * .9) / -mv.z;
}`

const frag = /* glsl */ `
varying float vAlpha;
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = smoothstep(.5, .05, d);
  gl_FragColor = vec4(vColor, a * vAlpha);
}`

export interface Agora {
  setOpen(v: number): void
  setPointer(x: number, y: number): void
  setRunning(v: boolean): void
  dispose(): void
}

export function createAgora(canvas: HTMLCanvasElement, opts: { dense: boolean; onReady?: () => void }): Agora {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' })
  const pr = Math.min(window.devicePixelRatio || 1, 1.75)
  renderer.setPixelRatio(pr)
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(35, 1, 0.1, 50)
  const group = new Group()
  scene.add(group)

  const RING = opts.dense ? 9000 : 3800
  const BEAM = opts.dense ? 1400 : 800
  const n = RING + BEAM
  const aA = new Float32Array(n), aOff = new Float32Array(n), aSeed = new Float32Array(n), aKind = new Float32Array(n)
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
  for (let i = 0; i < n; i++) {
    const beam = i >= RING
    aKind[i] = beam ? 1 : 0
    aSeed[i] = Math.random()
    aA[i] = beam ? (Math.random() * 2 - 1) * 1.22 : Math.random() * Math.PI * 2
    aOff[i] = beam ? gauss() : gauss()
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3)) // positions computed in shader
  geo.setAttribute('aA', new BufferAttribute(aA, 1))
  geo.setAttribute('aOff', new BufferAttribute(aOff, 1))
  geo.setAttribute('aSeed', new BufferAttribute(aSeed, 1))
  geo.setAttribute('aKind', new BufferAttribute(aKind, 1))

  const uniforms = {
    uTime: { value: 0 }, uIntro: { value: 0 }, uOpen: { value: 0 }, uPR: { value: pr }, uSize: { value: 0 },
  }
  const mat = new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const points = new Points(geo, mat)
  points.frustumCulled = false
  group.add(points)

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    // Points are sized in pixels: scale them with the ring so small screens stay airy.
    uniforms.uSize.value = (opts.dense ? 34 : 40) * Math.min(Math.max(Math.min(w, h) / 760, 0.5), 1.15)
    camera.aspect = w / h
    // Fit the ring (diameter ~2.5 incl. beam) to ~78% of the smaller viewport side.
    const fov = (camera.fov * Math.PI) / 180
    const needH = 2.7 / 0.78
    const zH = needH / (2 * Math.tan(fov / 2))
    const zW = needH / (2 * Math.tan(fov / 2) * camera.aspect)
    camera.position.z = Math.max(zH, zW)
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  let running = true, raf = 0, last = performance.now(), t = 0, open = 0, openTarget = 0
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 }
  const start = performance.now()

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    t += dt
    uniforms.uTime.value = t
    uniforms.uIntro.value = Math.min((now - start) / 2600, 1)
    open += (openTarget - open) * Math.min(dt * 6, 1)
    uniforms.uOpen.value = open
    ptr.x += (ptr.tx - ptr.x) * Math.min(dt * 2.5, 1)
    ptr.y += (ptr.ty - ptr.y) * Math.min(dt * 2.5, 1)
    group.rotation.y = ptr.x * 0.42 + Math.sin(t * 0.21) * 0.06
    group.rotation.x = -ptr.y * 0.3 + Math.cos(t * 0.17) * 0.05
    group.rotation.z = open * 0.35
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(frame)
  requestAnimationFrame(() => opts.onReady?.())

  return {
    setOpen: (v) => { openTarget = v },
    setPointer: (x, y) => { ptr.tx = x; ptr.ty = y },
    setRunning: (v) => {
      if (v === running) return
      running = v
      if (v) { last = performance.now(); raf = requestAnimationFrame(frame) } else cancelAnimationFrame(raf)
    },
    dispose: () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      geo.dispose(); mat.dispose(); renderer.dispose()
    },
  }
}
