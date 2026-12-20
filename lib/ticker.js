// Общий такт отрисовки для всех декоративных движений сайта.
// Один requestAnimationFrame на страницу. Подписчик возвращает false, когда успокоился,
// и сразу выбывает: в покое кадры не запрашиваются вовсе. В фоновой вкладке такт стоит.

const subs = new Set()
let raf = 0
let last = 0
let bound = false

function loop(t) {
  raf = 0
  const dt = last ? Math.min(64, Math.max(1, t - last)) : 16
  last = t
  subs.forEach((fn) => {
    let keep = true
    try { keep = fn(t, dt) !== false } catch (_) { keep = false }
    if (!keep) subs.delete(fn)
  })
  if (subs.size && !document.hidden) raf = requestAnimationFrame(loop)
  else last = 0
}

function kick() {
  if (!raf && subs.size && !document.hidden) raf = requestAnimationFrame(loop)
}

function bind() {
  if (bound || typeof document === 'undefined') return
  bound = true
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      last = 0
    } else {
      kick()
    }
  })
}

export function addTick(fn) {
  bind()
  subs.add(fn)
  kick()
  return () => { subs.delete(fn) }
}

// Критически демпфированная пружина (затухание 1.0, без отскока).
// response: время отклика в секундах, как у пружин Apple.
// Состояние { x, v } меняется на месте; возвращает true, когда значение успокоилось.
export function springStep(s, target, dt, response = 0.5) {
  const w = (2 * Math.PI) / response
  const h = dt / 1000
  const a = -2 * w * s.v - w * w * (s.x - target)
  s.v += a * h
  s.x += s.v * h
  if (Math.abs(s.x - target) < 0.005 && Math.abs(s.v) < 0.005) {
    s.x = target
    s.v = 0
    return true
  }
  return false
}

export const easeOut = (t) => 1 - Math.pow(1 - t, 3)
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
