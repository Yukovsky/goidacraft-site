import { useEffect, useRef } from 'react'
import { addTick } from '../lib/ticker'
import { effectsOn, subscribeEffects } from '../lib/effects'

// Падающий снег на холсте: три плана глубины, ветер, указатель мягко раздвигает снежинки.
// Рисует только пока блок на экране и вкладка активна; при выключенных эффектах холст пуст.
export default function SnowField({ density = 1, className = 'snowfield', wind = 0.25 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let dpr = 1
    let flakes = []
    let visible = false
    let live = false
    let off = null
    const ptr = { x: -9999, y: -9999, on: false }

    const seed = () => {
      const area = w * h
      const count = Math.round(Math.min(260, (area / 9000) * density))
      flakes = Array.from({ length: count }, () => spawn(true))
    }
    const spawn = (anywhere) => {
      const z = Math.random()
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        z,
        r: 0.6 + z * 2.2,
        vy: 14 + z * 46,
        sway: Math.random() * Math.PI * 2,
        sw: 0.4 + Math.random() * 1.2,
        dx: 0,
        a: 0.35 + z * 0.6,
      }
    }
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      seed()
    }
    const tick = (t, dt) => {
      if (!visible || !live) { off = null; return false }
      const s = dt / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#ffffff'
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.sway += s * f.sw
        f.y += f.vy * s
        f.x += (Math.sin(f.sway) * 12 + wind * 40 * f.z) * s + f.dx * s
        f.dx *= 0.94
        if (ptr.on) {
          const dx = f.x - ptr.x
          const dy = f.y - ptr.y
          const d2 = dx * dx + dy * dy
          if (d2 < 12000 && d2 > 1) {
            const d = Math.sqrt(d2)
            const push = (1 - d / 110) * 260 * (0.4 + f.z)
            f.dx += (dx / d) * push * s * 6
            f.y += (dy / d) * push * s * 0.6
          }
        }
        if (f.y > h + 6) { flakes[i] = spawn(false); continue }
        if (f.x > w + 6) f.x = -6
        else if (f.x < -6) f.x = w + 6
        ctx.globalAlpha = f.a
        if (f.r < 1.4) ctx.fillRect(f.x, f.y, f.r * 1.4, f.r * 1.4)
        else {
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, 6.283)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      return true
    }
    const start = () => { if (!off && visible && live) off = addTick(tick) }
    const stop = () => { if (off) off(); off = null; ctx.clearRect(0, 0, canvas.width, canvas.height) }
    const setLive = (on) => { live = on; if (on) start(); else stop() }

    resize()
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start() }, { rootMargin: '80px' })
    io.observe(canvas)
    const ro = new ResizeObserver(() => resize())
    ro.observe(canvas)
    const host = canvas.parentElement
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      ptr.x = e.clientX - r.left
      ptr.y = e.clientY - r.top
      ptr.on = e.pointerType === 'mouse'
    }
    const onLeave = () => { ptr.on = false }
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave, { passive: true })
    setLive(effectsOn())
    const unsub = subscribeEffects(setLive)
    return () => {
      unsub()
      io.disconnect()
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      if (off) off()
    }
  }, [density, wind])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
