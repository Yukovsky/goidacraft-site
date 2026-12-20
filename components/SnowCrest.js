import { useEffect, useRef } from 'react'
import { addTick } from '../lib/ticker'
import { effectsOn, subscribeEffects } from '../lib/effects'

// Снежная шапка на крупной кнопке: лежит на верхней кромке и наплывает на саму кнопку
// (объём, голубая тень снизу, сосульки, свес по бокам). Холст не ловит указатель и не меняет область нажатия.
// Указатель растапливает снег в радиусе ~28 px за 100–180 мс, след держится секунду и зарастает за 2–4 с.
// Путь между событиями интерполируется шагом 4 px, чтобы быстрый взмах оставлял непрерывный след.

const CELL = 2 // CSS px на один снежный пиксель
const EDGE = 14 // кромка кнопки внутри холста (холст начинается на 14 px выше кнопки)
const CANVAS_H = 40 // 14 px над кромкой и 26 px на самой кнопке (шапка, сосульки, крупицы)
const OVER = 5 // свес за боковые края кнопки
const RADIUS = 28
const MELT_IN = 140
const HOLD = 1000
const REGROW = 3000

const C_HI = '#ffffff'
const C_TOP = '#f4f8ff'
const C_BODY = '#e6eefc'
const C_LOW = '#cfdcf4'
const C_EDGE = '#a9bde3'
const C_SHADOW = 'rgba(30, 14, 0, 0.30)'

const engines = new Set()
let bound = false

function onMove(e) { engines.forEach((en) => en.move(e)) }
function onDown(e) { engines.forEach((en) => en.down(e)) }
function onInvalidate() {
  engines.forEach((en) => {
    en.rectDirty = true
    en.last = null
  })
}

function bindGlobal() {
  if (bound) return
  bound = true
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onDown, { passive: true })
  window.addEventListener('scroll', onInvalidate, { passive: true, capture: true })
  window.addEventListener('resize', onInvalidate, { passive: true })
}

function unbindGlobal() {
  if (!bound || engines.size) return
  bound = false
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerdown', onDown)
  window.removeEventListener('scroll', onInvalidate, { capture: true })
  window.removeEventListener('resize', onInvalidate)
}

function makeRng(seed) {
  let s = seed >>> 0 || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return ((s >>> 0) % 10000) / 10000
  }
}

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

class CrestEngine {
  constructor(canvas, seed) {
    this.canvas = canvas
    this.host = canvas.parentElement
    this.ctx = canvas.getContext('2d')
    this.seed = seed
    this.rect = null
    this.rectDirty = true
    this.last = null
    this.particles = []
    this.running = false
    this.live = false
    this.tickOff = null
    this.stepFn = (t, dt) => this.step(t, dt)
    this.resize()
  }

  resize() {
    const w = Math.max(1, Math.round(this.canvas.offsetWidth))
    const dpr = Math.min(3, window.devicePixelRatio || 1)
    this.w = w
    this.dpr = dpr
    this.canvas.width = Math.round(w * dpr)
    this.canvas.height = Math.round(CANVAS_H * dpr)
    const n = Math.ceil(w / CELL)
    const rnd = makeRng(this.seed)
    const up = new Float32Array(n)
    const down = new Float32Array(n)
    const drip = new Float32Array(n)
    let u = 2.6
    let d = 3
    const over = Math.ceil(OVER / CELL)
    for (let i = 0; i < n; i++) {
      u += (rnd() - 0.5) * 1.1
      if (rnd() < 0.05) u += 1.6 // сугробик
      u = Math.max(2, Math.min(6, u))
      d += (rnd() - 0.5) * 1.2
      d = Math.max(2.6, Math.min(5.6, d))
      const edge = Math.min(i, n - 1 - i)
      let uu = u
      let dd = d
      if (edge < over) {
        // свес: тоньше сверху и чуть провисает вниз, за краем кнопки
        const k = edge / over
        uu = 1 + (u - 1) * k
        dd = 1 + rnd() * 1.5 + k
      }
      up[i] = Math.round(uu)
      down[i] = Math.round(dd)
      if (edge >= over + 2 && rnd() < 0.09) drip[i] = 2 + Math.floor(rnd() * 4)
    }
    // сосульки шириной в два столбика
    for (let i = 1; i < n; i++) if (drip[i - 1] > 0 && drip[i] === 0 && rnd() < 0.6) drip[i] = Math.max(1, drip[i - 1] - 1)
    this.n = n
    this.h = up
    this.low = down
    this.drip = drip
    this.m = new Float32Array(n)
    this.target = new Float32Array(n)
    this.touch = new Float64Array(n).fill(-1e9)
    this.particles = []
    this.rectDirty = true
    this.draw()
  }

  reset() {
    this.m.fill(0)
    this.target.fill(0)
    this.touch.fill(-1e9)
    this.particles = []
    this.last = null
    if (this.tickOff) this.tickOff()
    this.tickOff = null
    this.running = false
    this.draw()
  }

  getRect() {
    if (this.rectDirty || !this.rect) {
      this.rect = this.canvas.getBoundingClientRect()
      this.rectDirty = false
    }
    return this.rect
  }

  draw() {
    const { ctx, dpr, n, h, m, low: down, drip } = this
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, this.w, CANVAS_H)
    for (let i = 0; i < n; i++) {
      const keep = 1 - m[i]
      if (keep <= 0.03) continue
      const x = i * CELL
      const upC = Math.max(0, Math.round(h[i] * keep))
      const keepLow = Math.pow(keep, 0.7)
      const downC = Math.max(0, Math.round(down[i] * keepLow))
      const dripC = keep > 0.85 ? drip[i] : 0
      const top = EDGE - upC * CELL
      const bottom = EDGE + downC * CELL
      // тень от шапки на кнопке
      if (downC > 0) {
        ctx.fillStyle = C_SHADOW
        ctx.fillRect(x, bottom, CELL, CELL + (dripC ? dripC * CELL : 0))
      }
      for (let y = top; y < bottom; y += CELL) {
        let c = C_BODY
        if (y === top) c = keep > 0.98 && (i * 7) % 11 === 0 ? C_HI : C_TOP
        else if (y >= bottom - CELL) c = C_EDGE
        else if (y >= EDGE + CELL) c = C_LOW
        ctx.fillStyle = c
        // подтаявший нижний край чуть прозрачнее
        ctx.globalAlpha = y >= bottom - CELL ? 0.82 : 1
        ctx.fillRect(x, y, CELL, CELL)
        ctx.globalAlpha = 1
      }
      if (dripC) {
        for (let k = 0; k < dripC; k++) {
          ctx.fillStyle = k === dripC - 1 ? C_EDGE : C_LOW
          ctx.globalAlpha = 1 - k * 0.12
          ctx.fillRect(x, bottom + k * CELL, CELL, CELL)
        }
        ctx.globalAlpha = 1
      }
    }
    for (let k = 0; k < this.particles.length; k++) {
      const p = this.particles[k]
      ctx.globalAlpha = Math.max(0, Math.min(1, p.a))
      ctx.fillStyle = C_HI
      ctx.fillRect(Math.round(p.x), Math.round(p.y), CELL, CELL)
    }
    ctx.globalAlpha = 1
  }

  meltAt(x, y, R, now) {
    const i0 = Math.max(0, Math.floor((x - R) / CELL))
    const i1 = Math.min(this.n - 1, Math.ceil((x + R) / CELL))
    for (let i = i0; i <= i1; i++) {
      const cx = (i + 0.5) * CELL
      const top = EDGE - this.h[i] * CELL * (1 - this.m[i])
      const low = EDGE + this.low[i] * CELL
      const dy = y < top ? top - y : y > low ? y - low : 0
      const d = Math.hypot(cx - x, dy)
      if (d >= R) continue
      const k = d / R
      // в центре тает полностью, к краю радиуса частично и с осыпанием
      const intensity = k < 0.45 ? 1 : 1 - ((k - 0.45) / 0.55) * 0.9
      if (intensity > this.target[i]) this.target[i] = intensity
      this.touch[i] = now
      if (k > 0.5 && this.m[i] < 0.85 && this.particles.length < 36 && Math.random() < 0.07) {
        this.particles.push({
          x: i * CELL,
          y: top,
          vx: (Math.random() - 0.5) * 0.03,
          vy: -0.01 - Math.random() * 0.02,
          a: 1,
        })
      }
    }
  }

  toLocal(cx, cy, r) {
    const sx = r.width ? this.w / r.width : 1
    const sy = r.height ? CANVAS_H / r.height : 1
    return { x: (cx - r.left) * sx, y: (cy - r.top) * sy }
  }

  move(e) {
    if (!this.live || e.pointerType === 'touch') return
    const r = this.getRect()
    if (!r || !r.width) return
    const { x, y } = this.toLocal(e.clientX, e.clientY, r)
    const prev = this.last
    this.last = { x, y }
    const R = RADIUS
    const minX = prev ? Math.min(x, prev.x) : x
    const maxX = prev ? Math.max(x, prev.x) : x
    const minY = prev ? Math.min(y, prev.y) : y
    const maxY = prev ? Math.max(y, prev.y) : y
    if (maxX < -R || minX > this.w + R || maxY < -R || minY > CANVAS_H + R) return
    const now = performance.now()
    if (prev) {
      const dx = x - prev.x
      const dy = y - prev.y
      const dist = Math.hypot(dx, dy)
      if (dist > 900) {
        this.meltAt(x, y, R, now)
      } else {
        const steps = Math.max(1, Math.ceil(dist / 4))
        for (let s = 1; s <= steps; s++) this.meltAt(prev.x + (dx * s) / steps, prev.y + (dy * s) / steps, R, now)
      }
    } else {
      this.meltAt(x, y, R, now)
    }
    this.wake()
  }

  // Касание и перо: короткая реакция в точке контакта, переход по ссылке не задерживается.
  down(e) {
    if (!this.live || e.pointerType === 'mouse') return
    const hr = this.host ? this.host.getBoundingClientRect() : null
    if (!hr) return
    if (e.clientX < hr.left - 8 || e.clientX > hr.right + 8 || e.clientY < hr.top - EDGE - 8 || e.clientY > hr.bottom + 8) return
    const r = this.getRect()
    const { x } = this.toLocal(e.clientX, e.clientY, r)
    this.meltAt(x, EDGE, RADIUS * 0.7, performance.now())
    this.last = null
    this.wake()
  }

  wake() {
    if (this.running || !this.live) return
    this.running = true
    this.tickOff = addTick(this.stepFn)
  }

  step(t, dt) {
    const now = performance.now()
    const kIn = 1 - Math.exp(-dt / 45)
    let busy = false
    let changed = false
    for (let i = 0; i < this.n; i++) {
      const since = now - this.touch[i]
      const m = this.m[i]
      if (since < MELT_IN + HOLD) {
        busy = true
        const tg = this.target[i]
        if (tg > m + 0.002) {
          this.m[i] = m + (tg - m) * kIn
          changed = true
        }
      } else if (m > 0) {
        this.target[i] = 0
        // зарастает от основания: сначала медленно, к концу быстрее
        const rate = (dt / REGROW) * (0.6 + 0.8 * (1 - m))
        const nm = m - rate
        this.m[i] = nm > 0 ? nm : 0
        changed = true
        busy = true
      }
    }
    if (this.particles.length) {
      const next = []
      for (let k = 0; k < this.particles.length; k++) {
        const p = this.particles[k]
        p.vy += 0.0011 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.a -= dt / 520
        if (p.a > 0 && p.y < CANVAS_H) next.push(p)
      }
      this.particles = next
      changed = true
      busy = true
    }
    if (changed) this.draw()
    if (!busy) {
      this.running = false
      this.tickOff = null
      return false
    }
    return true
  }

  destroy() {
    engines.delete(this)
    if (this.tickOff) this.tickOff()
    this.tickOff = null
    this.running = false
    unbindGlobal()
  }
}

export default function SnowCrest({ seed = 'crest' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || !canvas.getContext) return undefined
    const engine = new CrestEngine(canvas, hash(String(seed)))
    const setLive = (on) => {
      engine.live = on
      if (on) {
        engines.add(engine)
        bindGlobal()
      } else {
        engines.delete(engine)
        engine.reset()
        unbindGlobal()
      }
    }
    setLive(effectsOn())
    const unsub = subscribeEffects(setLive)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => engine.resize()) : null
    if (ro) ro.observe(canvas)
    const onZoom = () => {
      if (Math.min(3, window.devicePixelRatio || 1) !== engine.dpr) engine.resize()
    }
    window.addEventListener('resize', onZoom)
    return () => {
      unsub()
      if (ro) ro.disconnect()
      window.removeEventListener('resize', onZoom)
      engine.destroy()
    }
  }, [seed])

  return <canvas ref={ref} className="snow-crest" aria-hidden="true" />
}
