import { useEffect, useRef, useState } from 'react'
import { addTick } from '../lib/ticker'
import { effectsOn, subscribeEffects } from '../lib/effects'

// Ночное озеро под затмением. Гость с крыльями стоит на льду спиной к зрителю.
// Нажмите и держите «Подойти ближе»: камера медленно подходит, края темнеют, корона затмения наливается красным.
// Дошли до конца, и гость оборачивается. Отпустили раньше, и камера отходит назад с того места, где была.
// Короткое нажатие (или Enter) проходит весь путь само, повторное нажатие отводит камеру.
// Прогресс пишется в CSS-переменную --p на .lake каждый кадр, React обновляется только на смене состояния.
const IN_MS = 2400
const OUT_MS = 1100
const TAP_MS = 260

export default function NightLake() {
  const stageRef = useRef(null)
  const btnRef = useRef(null)
  const [phase, setPhase] = useState('idle') // idle | near | turned
  const ctl = useRef({ p: 0, hold: false, auto: false, downAt: 0, off: null, turned: false })

  useEffect(() => {
    const stage = stageRef.current
    const btn = btnRef.current
    if (!stage || !btn) return undefined
    const c = ctl.current
    const root = stage.closest('.lake')
    const write = () => root.style.setProperty('--p', c.p.toFixed(4))
    const setTurned = (v) => {
      if (c.turned === v) return
      c.turned = v
      setPhase(v ? 'turned' : c.p > 0 ? 'near' : 'idle')
    }
    const step = (t, dt) => {
      const forward = c.hold || c.auto
      if (forward) c.p = Math.min(1, c.p + dt / IN_MS)
      else if (!c.turned) c.p = Math.max(0, c.p - dt / OUT_MS)
      write()
      if (c.p >= 1 && forward) setTurned(true)
      if (!forward && c.p <= 0) { setPhase('idle'); c.off = null; return false }
      if (c.p >= 1 && forward) { c.off = null; return false }
      return true
    }
    const wake = () => { if (!c.off) c.off = addTick(step) }
    const retreat = () => {
      c.hold = false
      c.auto = false
      setTurned(false)
      if (!effectsOn()) { c.p = 0; write(); setPhase('idle'); return }
      setPhase('near')
      wake()
    }
    const press = () => {
      if (c.turned) { c.downAt = 0; retreat(); return }
      c.downAt = performance.now()
      if (!effectsOn()) { c.p = 1; write(); setTurned(true); return }
      c.hold = true
      setPhase('near')
      wake()
    }
    const release = () => {
      if (!c.downAt) return
      const quick = performance.now() - c.downAt < TAP_MS
      c.downAt = 0
      c.hold = false
      if (c.turned) return
      if (quick) { c.auto = true; wake(); return }
      if (!c.auto) wake()
    }
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return
      btn.setPointerCapture?.(e.pointerId)
      press()
    }
    const onKeyDown = (e) => {
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press() }
    }
    const onKeyUp = (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); release() }
    }
    btn.addEventListener('pointerdown', onDown)
    btn.addEventListener('pointerup', release)
    btn.addEventListener('pointercancel', release)
    btn.addEventListener('keydown', onKeyDown)
    btn.addEventListener('keyup', onKeyUp)
    btn.addEventListener('contextmenu', (e) => e.preventDefault())
    // Ушли от сцены: камера тихо возвращается на место
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && (c.p > 0 || c.turned)) { c.p = 0; c.hold = false; c.auto = false; write(); setTurned(false); setPhase('idle') } }, { threshold: 0 })
    io.observe(stage)
    const unsub = subscribeEffects((on) => { if (!on && c.off) { c.off(); c.off = null; c.p = c.turned ? 1 : 0; write() } })
    write()
    return () => {
      unsub()
      io.disconnect()
      if (c.off) c.off()
      btn.removeEventListener('pointerdown', onDown)
      btn.removeEventListener('pointerup', release)
      btn.removeEventListener('pointercancel', release)
      btn.removeEventListener('keydown', onKeyDown)
      btn.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  const caption = phase === 'turned'
    ? 'Он обернулся. Его укус заразен: можно и самому стать вампиром, и тогда солнце начнёт жечь.'
    : phase === 'near'
      ? 'Лёд скрипит под ногами. Гость ещё не заметил вас.'
      : 'Гость стоит на льду спиной к берегу и смотрит на затмение. Зажмите кнопку, чтобы подойти.'

  return (
    <div className="lake" data-phase={phase} data-reveal="zoom">
      <div className="lake-frame">
        <div className="lake-stage" ref={stageRef}>
          <div className="lake-cam">
            <img className="lake-plate" src="/assets/winter/night/lake-eclipse.webp" srcSet="/assets/winter/night/lake-eclipse-1400.webp 1400w, /assets/winter/night/lake-eclipse.webp 2688w" sizes="(max-width: 1340px) 100vw, 1320px" alt="Ночное озеро под затмением: крылатая фигура стоит на льду спиной к зрителю, вдали башня" width="2688" height="1512" loading="lazy" decoding="async" />
            <span className="lake-corona" aria-hidden="true" />
            <div className="lake-guest" aria-hidden="true">
              <img src="/assets/winter/night/visitor.webp" alt="" width="1640" height="860" loading="lazy" decoding="async" />
              <span className="lake-eyes"><i /><i /></span>
            </div>
          </div>
          <div className="lake-shade" aria-hidden="true" />
        </div>
      </div>
      <div className="lake-hud">
        <p className="lake-caption" role="status" aria-live="polite">{caption}</p>
        <button ref={btnRef} type="button" className="btn btn-frost lake-approach" aria-pressed={phase === 'turned'}>
          <span className="lake-approach-fill" aria-hidden="true" />
          <span className="lake-approach-text">{phase === 'turned' ? 'Отойти' : 'Подойти ближе'}</span>
        </button>
      </div>
    </div>
  )
}
