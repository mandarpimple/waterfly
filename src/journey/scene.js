import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/* ------------------------------------------------------------------
 * The scroll journey's 3D bottle.
 *
 * One fixed full-screen canvas sits between the section backgrounds and
 * the section content. Each chapter (<section data-chapter>) may hold an
 * empty `[data-slot]` box in its layout: the bottle flies into that box.
 * So the bottle's placement always follows the CSS grid, at every size.
 * Rotation, size, label and droplet states per chapter live in KEYFRAMES.
 * ------------------------------------------------------------------ */

import { SIZES } from './sizes'

const TAU = Math.PI * 2

const DEFAULT = { x: 0, y: 0, h: 0.7, ry: 0, rz: 0, lab: 1, vis: 1, size: 2, drp: 1, sh: 0 }
const HIDDEN = { x: 0, y: -1.7, h: 0.6, vis: 0 }

/* [t, state]: t is the position through a pinned chapter (0..1); plain chapters use .5 */
const KEYFRAMES = {
  home: [[0.5, { ry: -0.55, rz: -0.1, drp: 0.06, sh: 1 }]],
  pure: [[0.5, { ry: TAU - 0.35, rz: 0.07, drp: 1 }]],
  studio: [[0.5, { ry: TAU * 2, sh: 0.8 }]],
  sizes: [[0, { ry: TAU * 2 + 0.5, size: 0, sh: 0.8 }], [1, { ry: TAU * 2 - 0.5, size: 3, sh: 0.8 }]],
  process: [[0, { ry: TAU * 3, lab: 0 }], [0.5, { ry: TAU * 3 + 0.2, lab: 1 }], [1, { ry: TAU * 3 + 0.9, rz: -0.14 }]],
  wild: [[0, { ...HIDDEN, ry: TAU * 3.5 }], [1, { ...HIDDEN, ry: TAU * 3.5 }]],
  trust: [[0.5, { ...HIDDEN, ry: TAU * 3.6 }]],
  words: [[0.5, { ...HIDDEN, ry: TAU * 3.75 }]],
  quote: [[0.5, { ry: TAU * 4, sh: 1 }]],
}

/* Bottle profile traced from the real 700 ml Waterfly bottle (public/gallery/13.jpg):
 * petaloid foot, slight waist, long straight body, long dome into a short neck.
 * Units: height 2.9, origin at the middle. [radius, y] */
const PROFILE = [
  [0, -1.36], [0.12, -1.385], [0.26, -1.43], [0.38, -1.45], [0.45, -1.425], [0.48, -1.36], [0.48, -1.28],
  [0.468, -1.22], [0.48, -1.16], [0.48, 0.46], [0.477, 0.56], [0.463, 0.67], [0.436, 0.78], [0.392, 0.89],
  [0.333, 0.98], [0.268, 1.05], [0.207, 1.11], [0.178, 1.15], [0.172, 1.18], [0.172, 1.24],
]
const BOTTLE_H = 2.93 // foot to cap top
const FILL_Y = 0.99 // filled to just under the neck, like the real bottles
const LBL = { y0: -1.1, y1: 0.17, r: 0.485, arc: 1.6 } // front sticker, ~90° of the wrap
const LW = 780
const LH = Math.round((LW * (LBL.y1 - LBL.y0)) / (LBL.r * LBL.arc))

const INKS = {
  clear: { bg: null, ink: '#0B3F6B', accent: '#1677C2', soft: 'rgba(11,63,107,.78)' },
  white: { bg: '#FFFFFF', ink: '#0B3F6B', accent: '#1677C2', soft: 'rgba(11,63,107,.78)' },
  blue: { bg: '#1677C2', ink: '#FFFFFF', accent: '#BFE6FF', soft: 'rgba(255,255,255,.88)' },
}
const FONT = '"Manrope", "Noto Sans Gujarati", "Noto Sans Devanagari", sans-serif'

const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10)
const clamp01 = (v) => Math.max(0, Math.min(1, v))

/* ------------------------------------------------------------ sticker artwork */
/* Laid out like the real Waterfly labels: "Specially packed for", the brand (vertical
 * when short like REVA / SUMA, stacked when long like Wakefit), a swoosh, net quantity,
 * then the Waterfly block with the details the printed labels carry. */
function paintLabel(ctx, { name, size, style, logo }) {
  const W = LW
  const H = LH
  const c = INKS[style] || INKS.clear
  const F = (w, s) => `${w} ${s}px ${FONT}`
  ctx.clearRect(0, 0, W, H)
  ctx.letterSpacing = '0px'
  ctx.beginPath()
  ctx.roundRect(0, 0, W, H, 18)
  if (c.bg) {
    ctx.fillStyle = c.bg
    ctx.fill()
  } else {
    ctx.fillStyle = 'rgba(255,255,255,.16)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,.55)'
    ctx.lineWidth = 3
    ctx.stroke()
  }
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  ctx.fillStyle = c.soft
  ctx.font = F(700, 24)
  ctx.letterSpacing = '5px'
  ctx.fillText('SPECIALLY PACKED FOR', W / 2, 52)
  ctx.letterSpacing = '0px'
  ctx.fillStyle = c.accent
  ctx.fillRect(W * 0.3, 80, W * 0.4, 3)

  const text = name.trim()
  const zoneTop = 110
  const zoneH = 750
  ctx.fillStyle = c.ink
  if (text.length <= 10) {
    const T = text.toUpperCase()
    let fs = 330
    ctx.font = F(800, fs)
    const w = ctx.measureText(T).width
    fs = Math.min(fs, (fs * (zoneH - 20)) / w, W * 0.46)
    ctx.font = F(800, fs)
    ctx.save()
    ctx.translate(W * 0.44, zoneTop + zoneH / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.letterSpacing = `${-fs * 0.02}px`
    ctx.fillText(T, 0, 0)
    ctx.restore()
    ctx.letterSpacing = '0px'
    ctx.save()
    ctx.translate(W * 0.44 + fs * 0.5 + 28, zoneTop + zoneH / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.fillStyle = c.accent
    ctx.font = F(700, 30)
    ctx.fillText('Premium Drinking Water', 0, 0)
    ctx.restore()
  } else {
    const words = text.split(/\s+/)
    const lines = []
    let cur = ''
    ctx.font = F(800, 100)
    for (const wd of words) {
      const t = cur ? `${cur} ${wd}` : wd
      if (ctx.measureText(t).width > W * 1.5 && cur) {
        lines.push(cur)
        cur = wd
      } else cur = t
    }
    lines.push(cur)
    let fs = 140
    ctx.font = F(800, fs)
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
    fs = Math.min(fs, (fs * (W - 70)) / widest, (zoneH - 120) / lines.length / 1.05)
    ctx.font = F(800, fs)
    const y0 = zoneTop + zoneH / 2 - (lines.length * fs * 1.02) / 2 + fs * 0.5 - 30
    lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * fs * 1.02))
    ctx.fillStyle = c.accent
    ctx.font = F(600, 30)
    ctx.fillText('Premium Drinking Water', W / 2, y0 + lines.length * fs * 1.02 + 20)
  }

  ctx.fillStyle = c.accent
  ctx.beginPath()
  ctx.moveTo(0, 905)
  ctx.bezierCurveTo(W * 0.3, 860, W * 0.65, 950, W, 880)
  ctx.lineTo(W, 912)
  ctx.bezierCurveTo(W * 0.65, 985, W * 0.3, 895, 0, 935)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = c.ink
  ctx.font = F(600, 24)
  ctx.fillText('— Net Qty. —', W / 2, 985)
  ctx.font = F(800, 52)
  ctx.fillText(size, W / 2, 1035)

  const by = 1095
  ctx.fillStyle = c.soft
  ctx.fillRect(36, by, W - 72, 2)
  if (logo?.complete && logo.naturalWidth) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(96, by + 64, 46, 0, TAU)
    ctx.fillStyle = '#fff'
    ctx.fill()
    ctx.clip()
    ctx.drawImage(logo, 52, by + 20, 88, 88)
    ctx.restore()
  }
  ctx.textAlign = 'left'
  ctx.fillStyle = c.ink
  ctx.font = F(500, 21)
  ctx.fillText('Premium Drinking Water by', 162, by + 36)
  ctx.font = F(800, 25)
  ctx.fillText('MKT: Waterfly', 162, by + 68)
  ctx.font = F(700, 21)
  ctx.fillText('@WATERFLY_SJ', 162, by + 98)
  ctx.textAlign = 'center'
  ctx.font = F(800, 23)
  ctx.fillText('For customization: 9376843845', W / 2, by + 150)
  ctx.fillStyle = c.soft
  ctx.font = F(500, 17)
  ctx.fillText('Crush the bottle after use', W / 2, by + 180)
}

/* ------------------------------------------------------------ geometry */
function buildBottle(env) {
  const pts = new THREE.SplineCurve(PROFILE.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(180)
  const rAt = (y) => {
    for (let i = pts.length - 1; i > 0; i--) {
      const a = pts[i - 1]
      const b = pts[i]
      if (a.y <= y && b.y >= y) return a.x + (b.x - a.x) * ((y - a.y) / Math.max(1e-6, b.y - a.y))
    }
    return 0.48
  }
  const bodyGeo = new THREE.LatheGeometry(pts, 160)
  // five-lobed petaloid foot
  const p = bodyGeo.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    const y = p.getY(i)
    const z = p.getZ(i)
    if (y > -1.24) continue
    const t = THREE.MathUtils.smoothstep(-y, 1.24, 1.45)
    const lobe = 0.5 + 0.5 * Math.cos(5 * Math.atan2(x, z))
    const k = 1 - 0.11 * t * (1 - lobe)
    p.setXYZ(i, x * k, y + 0.045 * t * (1 - lobe), z * k)
  }
  bodyGeo.computeVertexNormals()

  const bottle = new THREE.Group()

  /* PET: clear in the middle, denser and cooler toward the silhouette (fresnel),
   * which is how a real bottle reads against a light wall. */
  const pet = new THREE.MeshPhysicalMaterial({
    color: 0xeef5fb,
    roughness: 0.04,
    transparent: true,
    opacity: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    envMap: env,
    envMapIntensity: 1.9,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  pet.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `#include <opaque_fragment>
      float wfFr = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
      float wfEdge = pow(wfFr, 2.2);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.52, 0.65, 0.77), wfEdge * 0.65);
      gl_FragColor.a = clamp(gl_FragColor.a + wfEdge * 0.78, 0.0, 0.95);`,
    )
  }
  const body = new THREE.Mesh(bodyGeo, pet)
  body.renderOrder = 3
  bottle.add(body)

  // water, clipped at the fill line, with a meniscus disc
  const waterClip = new THREE.Plane(new THREE.Vector3(0, -1, 0), FILL_Y)
  const water = new THREE.Group()
  const inner = new THREE.Mesh(
    bodyGeo,
    new THREE.MeshPhysicalMaterial({ color: 0x74bcec, roughness: 0.06, transparent: true, opacity: 0.22, envMap: env, envMapIntensity: 1.3, clippingPlanes: [waterClip], depthWrite: false }),
  )
  inner.scale.set(0.955, 1, 0.955)
  water.add(inner)
  const surf = new THREE.Mesh(
    new THREE.CircleGeometry(rAt(FILL_Y) * 0.955, 64),
    new THREE.MeshPhysicalMaterial({ color: 0xd6efff, roughness: 0.02, transparent: true, opacity: 0.7, clearcoat: 1, envMap: env, envMapIntensity: 2, side: THREE.DoubleSide, depthWrite: false }),
  )
  surf.rotation.x = -Math.PI / 2
  surf.position.y = FILL_Y
  water.add(surf)
  water.renderOrder = 1
  bottle.add(water)

  // sticker
  const labelCanvas = document.createElement('canvas')
  labelCanvas.width = LW
  labelCanvas.height = LH
  const labelTex = new THREE.CanvasTexture(labelCanvas)
  labelTex.colorSpace = THREE.SRGBColorSpace
  labelTex.anisotropy = 8
  const labelClip = new THREE.Plane(new THREE.Vector3(0, -1, 0), LBL.y1)
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(LBL.r, LBL.r, LBL.y1 - LBL.y0, 72, 1, true, -LBL.arc / 2, LBL.arc),
    // printed ink keeps its true colour: no tone mapping, only a light sheen
    new THREE.MeshStandardMaterial({ map: labelTex, transparent: true, roughness: 0.35, envMap: env, envMapIntensity: 0.35, toneMapped: false, clippingPlanes: [labelClip], depthWrite: false }),
  )
  label.position.y = (LBL.y0 + LBL.y1) / 2
  label.renderOrder = 4
  bottle.add(label)

  // neck: clear support ring, tamper band, short ribbed white cap
  const capMat = new THREE.MeshPhysicalMaterial({ color: 0xf4f6f8, roughness: 0.55, clearcoat: 0.2, envMap: env, envMapIntensity: 0.9 })
  const flange = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.026, 72),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.6, clearcoat: 1, envMap: env, envMapIntensity: 1.6, depthWrite: false }),
  )
  flange.position.y = 1.205
  flange.renderOrder = 3
  const ridged = new THREE.CylinderGeometry(0.198, 0.198, 0.2, 160, 1)
  const rp = ridged.attributes.position
  for (let i = 0; i < rp.count; i++) {
    const x = rp.getX(i)
    const z = rp.getZ(i)
    if (Math.hypot(x, z) < 0.1) continue
    const k = 1 + 0.018 * Math.cos(Math.atan2(z, x) * 40)
    rp.setX(i, x * k)
    rp.setZ(i, z * k)
  }
  ridged.computeVertexNormals()
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.035, 72), capMat)
  band.position.y = 1.255
  const cap = new THREE.Mesh(ridged, capMat)
  cap.position.y = 1.375
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.198, 64), capMat)
  top.rotation.x = -Math.PI / 2
  top.position.y = 1.4755
  bottle.add(band, cap, top, flange)

  return { bottle, surf, waterClip, labelClip, labelCanvas, labelTex }
}

/* ------------------------------------------------------------ scene */
export function createBottleScene(canvas, { reduce = false, onSize } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.localClippingEnabled = true

  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer)
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
  pm.dispose()
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50)
  camera.position.set(0, 0, 10)
  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(3, 4, 5)
  const rim = new THREE.DirectionalLight(0xbfe6ff, 1.6)
  rim.position.set(-4, 1, -3)
  scene.add(key, rim)

  const B = buildBottle(env)
  scene.add(B.bottle)
  const labelCtx = B.labelCanvas.getContext('2d')

  // droplets: hover around the bottle in the hero, burst outward as you scroll away
  const N = 46
  const drops = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 20, 14),
    new THREE.MeshPhysicalMaterial({ color: 0xd8f0ff, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.9, envMap: env, envMapIntensity: 2.4 }),
    N,
  )
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const dropDirs = Array.from({ length: N }, (_, i) => ({
    a: (i / N) * TAU + rnd() * 0.4,
    r: 0.7 + rnd() * 0.9,
    y: -1.3 + rnd() * 1.2,
    s: 0.02 + rnd() ** 2 * 0.07,
    sp: 0.4 + rnd(),
    ph: rnd() * 6,
  }))
  scene.add(drops)

  // soft contact shadow
  const sc = document.createElement('canvas')
  sc.width = sc.height = 128
  const sx = sc.getContext('2d')
  const g = sx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(6,35,61,.7)')
  g.addColorStop(0.55, 'rgba(6,35,61,.25)')
  g.addColorStop(1, 'rgba(6,35,61,0)')
  sx.fillStyle = g
  sx.fillRect(0, 0, 128, 128)
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }))
  shadow.renderOrder = 0
  scene.add(shadow)

  /* ---------------- label state + print sweep */
  const logo = new Image()
  logo.src = '/logo.png'
  const label = { name: 'Your Brand', style: 'clear', sizeIdx: 2 }
  const off = document.createElement('canvas')
  off.width = LW
  off.height = LH
  let printFrom = null
  let printT = 1
  let spinKick = 0
  const drawLabel = () => {
    const args = { name: label.name, size: SIZES[label.sizeIdx].label, style: label.style, logo }
    if (printT >= 1 || !printFrom) paintLabel(labelCtx, args)
    else {
      // the new sticker prints top-down over the old one, like a print head passing
      paintLabel(off.getContext('2d'), args)
      const cut = Math.round(LH * (1 - Math.pow(1 - printT, 3)))
      labelCtx.clearRect(0, 0, LW, LH)
      labelCtx.drawImage(printFrom, 0, 0)
      labelCtx.clearRect(0, 0, LW, cut)
      if (cut > 0) labelCtx.drawImage(off, 0, 0, LW, cut, 0, 0, LW, cut)
      labelCtx.fillStyle = '#1677C2'
      labelCtx.fillRect(0, cut - 5, LW, 10)
    }
    B.labelTex.needsUpdate = true
  }
  const print = (animate = true) => {
    if (!animate || reduce) {
      printT = 1
      drawLabel()
      return
    }
    printFrom = document.createElement('canvas')
    printFrom.width = LW
    printFrom.height = LH
    printFrom.getContext('2d').drawImage(B.labelCanvas, 0, 0)
    printT = 0
    spinKick = 1
  }
  logo.onload = () => drawLabel()
  document.fonts?.ready.then(() => document.fonts.load(`800 100px "Manrope"`)).then(() => drawLabel())
  drawLabel()

  /* ---------------- choreography */
  let anchors = []
  let vw = innerWidth
  let vh = innerHeight
  const cur = { ...DEFAULT, y: -1.4, vis: 0 } // starts below the fold and rises in
  const target = { ...DEFAULT }

  function layout() {
    vw = innerWidth
    vh = innerHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, vw < 860 ? 1.5 : 1.75))
    renderer.setSize(vw, vh, false)
    camera.aspect = vw / vh
    camera.updateProjectionMatrix()

    anchors = []
    const sy = scrollY
    for (const sec of document.querySelectorAll('[data-chapter]')) {
      const kfs = KEYFRAMES[sec.id]
      if (!kfs) continue
      const r = sec.getBoundingClientRect()
      const top = r.top + sy
      const h = r.height
      const pinned = sec.hasAttribute('data-pin')
      const slot = sec.querySelector('[data-slot]')
      for (const [t, st] of kfs) {
        let at
        let place = {}
        if (pinned) {
          at = top + t * Math.max(0, h - vh)
          if (slot) {
            const stick = sec.querySelector('[data-stick]')
            const s = slot.getBoundingClientRect()
            const k = stick.getBoundingClientRect()
            place = { cx: s.left + s.width / 2, cy: s.top - k.top + s.height / 2, sh: s.height }
          }
        } else {
          at = top + h / 2 - vh / 2
          if (slot) {
            const s = slot.getBoundingClientRect()
            const slotTop = s.top + sy
            // tall chapters (phones): centre the scroll anchor on the slot instead
            if (h > vh * 1.05) at = slotTop + s.height / 2 - vh * 0.5
            place = { cx: s.left + s.width / 2, cy: slotTop - at + s.height / 2, sh: s.height }
          }
        }
        const pos = slot
          ? { x: (place.cx - vw / 2) / (vw / 2), y: -(place.cy - vh / 2) / (vh / 2), h: place.sh / vh }
          : {}
        anchors.push([Math.max(0, at), { ...DEFAULT, ...pos, ...st }])
        // Tall chapter (phones): the bottle scrolls away with its slot instead of
        // hovering over the copy below it, then the next chapter raises it again.
        const end = top + h - vh
        if (!pinned && slot && end > at + 10) {
          const y2 = pos.y + (end - at) / (vh / 2)
          anchors.push([end, { ...DEFAULT, ...pos, ...st, y: y2, vis: y2 > 1.1 ? 0 : (st.vis ?? 1) }])
        }
      }
    }
    anchors.sort((a, b) => a[0] - b[0])
    onScroll()
  }

  function sample(y) {
    if (!anchors.length) return DEFAULT
    if (y <= anchors[0][0]) return anchors[0][1]
    for (let i = 1; i < anchors.length; i++) {
      const [a0, s0] = anchors[i - 1]
      const [a1, s1] = anchors[i]
      if (y <= a1) {
        const t = smoother(clamp01((y - a0) / Math.max(1, a1 - a0)))
        const o = {}
        for (const k in DEFAULT) o[k] = s0[k] + (s1[k] - s0[k]) * t
        return o
      }
    }
    return anchors[anchors.length - 1][1]
  }

  let lastSize = -1
  function onScroll() {
    Object.assign(target, sample(scrollY))
    const si = Math.min(3, Math.max(0, Math.round(target.size)))
    if (si !== lastSize) {
      lastSize = si
      label.sizeIdx = si
      drawLabel()
      onSize?.(si)
    }
  }

  const ptr = { x: 0, y: 0 }
  const ptrC = { x: 0, y: 0 }
  const finePointer = matchMedia('(pointer: fine)').matches
  const onPointer = (e) => {
    ptr.x = e.clientX / vw - 0.5
    ptr.y = e.clientY / vh - 0.5
  }

  /* ---------------- frame loop */
  const clock = new THREE.Clock()
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const v3 = new THREE.Vector3()
  const sv = new THREE.Vector3()
  const up = new THREE.Vector3(0, -1, 0)
  let prevRy = 0
  let slosh = 0
  let raf = 0
  let running = true
  let idleFrames = 0

  function frame() {
    raf = requestAnimationFrame(frame)
    if (!running) return
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.elapsedTime
    const k = reduce ? 1 : 1 - Math.exp(-dt * 5.5) // damped follow: weight without lag
    for (const key in DEFAULT) cur[key] += (target[key] - cur[key]) * k
    if (finePointer && !reduce) {
      const kp = 1 - Math.exp(-dt * 3)
      ptrC.x += (ptr.x - ptrC.x) * kp
      ptrC.y += (ptr.y - ptrC.y) * kp
    }
    if (printT < 1) {
      printT = Math.min(1, printT + dt / 0.9)
      drawLabel()
    }
    spinKick *= Math.exp(-dt * 2.2)

    const vis = clamp01(cur.vis)
    // nothing on screen: render one clear frame, then idle
    if (vis < 0.01 && cur.drp > 0.98) {
      if (idleFrames++ > 1) return
    } else idleFrames = 0

    const hH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
    const hW = hH * camera.aspect
    const i0 = Math.floor(Math.min(2.999, Math.max(0, cur.size)))
    const f = cur.size - i0
    const sz = { h: SIZES[i0].h + (SIZES[i0 + 1].h - SIZES[i0].h) * f, r: SIZES[i0].r + (SIZES[i0 + 1].r - SIZES[i0].r) * f }
    // the slot fits the largest size; smaller sizes stand shorter inside it
    const unit = ((cur.h * hH * 2) / BOTTLE_H) * (sz.h / SIZES[3].h)
    const grow = 0.4 + 0.6 * vis
    const bob = reduce ? 0 : Math.sin(t * 1.1) * 0.012
    const { bottle } = B
    // keep the foot planted while the size changes: shift down by the missing height
    const footShift = ((1 - sz.h / SIZES[3].h) * cur.h * hH * 2) / 2
    bottle.position.set(cur.x * hW, cur.y * hH + bob * hH - footShift, 0)
    bottle.scale.set(((unit * sz.r) / sz.h) * grow, unit * grow, ((unit * sz.r) / sz.h) * grow)
    const ry = cur.ry + (reduce ? 0 : Math.sin(t * 0.5) * 0.1) + spinKick * Math.PI + ptrC.x * 0.22
    bottle.rotation.set(ptrC.y * 0.12, ry, cur.rz + (reduce ? 0 : Math.sin(t * 0.8) * 0.02))
    bottle.visible = vis > 0.01
    bottle.updateMatrixWorld()

    // water answers the spin: the meniscus tilts against angular velocity
    const w = (ry - prevRy) / Math.max(dt, 1e-3)
    prevRy = ry
    slosh += (Math.max(-1, Math.min(1, w * 0.05)) - slosh) * (1 - Math.exp(-dt * 4))
    B.surf.rotation.set(-Math.PI / 2 + slosh * 0.25, 0, (reduce ? 0 : Math.sin(t * 2) * 0.03) - cur.rz)

    // clipping planes live in world space: re-project from bottle space every frame
    const cut = LBL.y0 + (LBL.y1 - LBL.y0) * clamp01(cur.lab)
    B.labelClip.set(up, cut).applyMatrix4(bottle.matrixWorld)
    B.waterClip.set(up, FILL_Y).applyMatrix4(bottle.matrixWorld)

    const drp = clamp01(cur.drp)
    drops.visible = drp < 0.98 && vis > 0.01
    drops.material.opacity = 0.9 * (1 - drp)
    if (drops.visible) {
      for (let i = 0; i < N; i++) {
        const d = dropDirs[i]
        const a = d.a + (reduce ? 0 : t * 0.08 * d.sp)
        const r = d.r * (1 + drp * 3.2)
        v3.set(Math.cos(a) * r, d.y + drp * (1.2 + d.r) + (reduce ? 0 : Math.sin(t * d.sp + d.ph) * 0.06), Math.sin(a) * r * 0.6)
        v3.multiply(sv.setScalar(unit)).add(bottle.position)
        m4.compose(v3, q, sv.setScalar(d.s * unit * (1 - drp * 0.5)))
        drops.setMatrixAt(i, m4)
      }
      drops.instanceMatrix.needsUpdate = true
    }

    shadow.position.set(bottle.position.x, bottle.position.y - 1.47 * unit * grow, -0.6)
    shadow.scale.set(((1.6 * unit * sz.r) / sz.h) * grow, 0.24 * unit * grow, 1)
    shadow.material.opacity = Math.max(0, cur.sh) * vis * (1 - Math.min(1, Math.abs(cur.rz) * 2))

    renderer.render(scene, camera)
  }

  /* ---------------- wiring */
  const onVis = () => {
    running = !document.hidden
    clock.getDelta()
  }
  const ro = new ResizeObserver(() => layout())
  ro.observe(document.querySelector('main') || document.body)
  addEventListener('resize', layout)
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('pointermove', onPointer, { passive: true })
  document.addEventListener('visibilitychange', onVis)
  layout()
  raf = requestAnimationFrame(frame)

  return {
    setBrand(name, animate = true) {
      label.name = name?.trim() || 'Your Brand'
      print(animate)
    },
    setSticker(style) {
      label.style = style
      print(true)
    },
    relayout: layout,
    destroy() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      removeEventListener('resize', layout)
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVis)
      renderer.dispose()
    },
  }
}
