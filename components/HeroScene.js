import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { addTick, springStep } from '../lib/ticker'
import { effectsOn, subscribeEffects } from '../lib/effects'
import { ADDRESSES } from '../lib/site'
import SnowCrest from './SnowCrest'
import SnowField from './SnowField'
import IpPlate from './IpPlate'
import Gear from './Gear'
import { IconPlay } from './Icons'

// Первый кадр: долина с дирижаблем (valley-flight.webp, цельный кадр), падающий снег, туман, вывеска со снегом.
// Параллакс: указатель сдвигает долину и ближний туман в разные стороны, прокрутка уводит кадр медленнее страницы.
// На телефоне только прокрутка; при выключенных эффектах всё статично.
export default function HeroScene({ id = 'valley' }) {
  const rootRef = useRef(null)
  const plateRef = useRef(null)
  const fogRef = useRef(null)
  const signRef = useRef(null)
  const [region, setRegion] = useState(0)

  useEffect(() => {
    const root = rootRef.current
    const plate = plateRef.current
    const fog = fogRef.current
    const sign = signRef.current
    if (!root || !plate || !fog || !sign) return undefined
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const px = { x: 0, v: 0 }
    const py = { x: 0, v: 0 }
    const sc = { x: 0, v: 0 }
    let tx = 0
    let ty = 0
    let ts = 0
    let on = effectsOn()
    let off = null

    const write = () => {
      const s = sc.x
      plate.style.transform = `translate3d(${(-px.x * 14).toFixed(2)}px, ${(s * 0.28 - py.x * 10).toFixed(2)}px, 0) scale(1.08)`
      fog.style.transform = `translate3d(${(px.x * 26).toFixed(2)}px, ${(s * 0.12).toFixed(2)}px, 0)`
      sign.style.transform = `translate3d(${(px.x * 6).toFixed(2)}px, ${(py.x * 4 - s * 0.08).toFixed(2)}px, 0) rotateY(${(px.x * 4).toFixed(2)}deg) rotateX(${(-py.x * 3).toFixed(2)}deg)`
    }
    const step = (t, dt) => {
      const a = springStep(px, tx, dt, 1.1)
      const b = springStep(py, ty, dt, 1.1)
      const c = springStep(sc, ts, dt, 0.5)
      write()
      if (a && b && c) { off = null; return false }
      return true
    }
    const wake = () => { if (on && !off) off = addTick(step) }
    const onMove = (e) => {
      if (!fine.matches || e.pointerType !== 'mouse') return
      const r = root.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2
      wake()
    }
    const onLeave = () => { tx = 0; ty = 0; wake() }
    const onScroll = () => {
      const y = window.scrollY
      if (y > root.offsetHeight * 1.2) return
      ts = y
      wake()
    }
    const setOn = (v) => {
      on = v
      if (!v) {
        if (off) off()
        off = null
        plate.style.transform = ''
        fog.style.transform = ''
        sign.style.transform = ''
      } else wake()
    }
    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    const unsub = subscribeEffects(setOn)
    onScroll()
    return () => {
      unsub()
      if (off) off()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const addr = ADDRESSES[region]
  return (
    <section className="hero" id={id} ref={rootRef} aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <img ref={plateRef} className="hero-plate" src="/assets/winter/scene/valley-flight.webp" srcSet="/assets/winter/scene/valley-flight-1400.webp 1400w, /assets/winter/scene/valley-flight.webp 2688w" sizes="100vw" alt="" width="2688" height="1512" fetchPriority="high" decoding="async" />
        <div className="hero-tint" />
        <div className="hero-fog" ref={fogRef} />
        <div className="hero-glow" />
      </div>
      <SnowField density={1.1} className="snowfield hero-snow" />

      <div className="hero-body wrap">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-sign" ref={signRef} data-reveal="zoom" style={{ '--d': 0 }}>
            <img src="/assets/goida/title-snow.webp" alt="Гойдакрафт: Мёртвый снег" width="1003" height="259" />
          </h1>
          <p className="hero-lead lead" data-reveal style={{ '--d': 1 }}>
            Частный сервер на Create: Aeronautics. По заснеженной долине ходят поезда,
            над станциями висят дирижабли, а у озера по ночам кто-то ждёт.
          </p>
          <div className="hero-cta" data-reveal style={{ '--d': 2 }}>
            <Link href="/connect/" className="btn btn-brass btn-lg btn-title btn-crest">
              <SnowCrest seed="hero-connect" />
              <span>Как подключиться</span>
            </Link>
            <a href="#trailer" className="hero-link">
              <IconPlay className="ic" />
              <span>Смотреть трейлер</span>
            </a>
          </div>
          <div className="hero-server" data-reveal style={{ '--d': 3 }}>
            <div className="srv-tabs" role="group" aria-label="Адрес для региона">
              {ADDRESSES.map((a, i) => (
                <button key={a.host} type="button" className="srv-tab" aria-pressed={region === i} onClick={() => setRegion(i)}>
                  {a.label}
                </button>
              ))}
            </div>
            <IpPlate key={addr.host} host={addr.host} label="Гойдакрафт" note={`Minecraft 1.21.1 на NeoForge, ${addr.region === 'СНГ' ? 'вход для России и СНГ' : 'вход для Европы'}`} />
          </div>
        </div>
      </div>

      <div className="hero-machine" aria-hidden="true">
        <Gear size={190} kind="large" k={1} dur={40} style={{ left: '-50px', bottom: '-74px' }} />
        <Gear size={96} kind="small" k={-1.98} dur={20} reverse style={{ left: '118px', bottom: '-10px' }} />
        <Gear size={150} kind="large" k={-0.8} dur={50} reverse style={{ right: '-40px', bottom: '-60px' }} />
      </div>
      <div className="hero-rail rail-brass" aria-hidden="true" />
    </section>
  )
}
