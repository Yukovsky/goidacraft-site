import { useEffect, useRef, useState } from 'react'
import { effectsOn } from '../lib/effects'

// Склон с геосканером. Прибор лежит на снегу, как выпавший предмет в Minecraft, и тихо покачивается.
// Нажатие запускает волну по породе, стрелка прибора крутится, под склоном проявляется медная жила,
// а её блоки обводит тёплый контур. scan/ore.webp и scan/ore-glow.webp совмещены с rock.webp пиксель в пиксель.
const ORE = { x: 58, y: 73 }
const DEVICE = { x: 58, y: 38 }
const FRAMES = [0, 4, 8, 12, 16, 20, 24, 28]
const SET = (name) => `/assets/winter/scan/${name}-1600.webp 1600w, /assets/winter/scan/${name}.webp 2688w`
const HINT = {
  idle: 'Нажмите на геосканер, который лежит на снегу.',
  scanning: 'Геосканер слушает породу.',
  found: 'Под склоном медная жила, восемь блоков руды. Теперь понятно, где копать.',
}

export default function SlopeScanner() {
  const [phase, setPhase] = useState('idle')
  const [frame, setFrame] = useState(0)
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function scan() {
    if (phase !== 'idle') return
    if (!effectsOn()) { setPhase('found'); return }
    setPhase('scanning')
    for (let i = 0; i < 16; i++) timers.current.push(setTimeout(() => setFrame(FRAMES[i % FRAMES.length]), i * 95))
    timers.current.push(setTimeout(() => setPhase('found'), 1900))
  }

  const icon = phase === 'found' ? 'here' : phase === 'scanning' ? `frame_${String(frame).padStart(2, '0')}` : 'idle'
  return (
    <div className="slope" data-phase={phase} style={{ '--dx': `${DEVICE.x}%`, '--dy': `${DEVICE.y}%`, '--ox': `${ORE.x}%`, '--oy': `${ORE.y}%` }} data-reveal="zoom">
      <div className="frame-brass slope-frame">
        <div className="frame-inner slope-stage">
          <img className="slope-rock" src="/assets/winter/scan/rock.webp" srcSet={SET('rock')} sizes="(max-width: 1240px) 100vw, 1200px" alt="Разрез заснеженного склона: лес, слой земли и камень" width="2688" height="1512" loading="lazy" decoding="async" />
          <img className="slope-ore" src="/assets/winter/scan/ore.webp" srcSet={SET('ore')} sizes="(max-width: 1240px) 100vw, 1200px" alt="" aria-hidden="true" width="2688" height="1512" loading="lazy" decoding="async" />
          <img className="slope-glow" src="/assets/winter/scan/ore-glow.webp" srcSet={SET('ore-glow')} sizes="(max-width: 1240px) 100vw, 1200px" alt="" aria-hidden="true" width="2688" height="1512" loading="lazy" decoding="async" />
          <span className="slope-wave" aria-hidden="true"><i /><i /><i /></span>
          <span className="slope-scanline" aria-hidden="true" />
          <button
            type="button"
            className="slope-device"
            onClick={scan}
            disabled={phase !== 'idle'}
            aria-label={phase === 'found' ? 'Геосканер нашёл медную жилу под склоном' : 'Включить геосканер и просканировать склон'}
          >
            <span className="dev-item"><img src={`/assets/winter/scan/${icon}.png`} alt="" width="16" height="16" /></span>
            <span className="dev-shadow" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="slope-hint" role="status" aria-live="polite">
        <img src={`/assets/winter/scan/${phase === 'found' ? 'here' : 'idle'}.png`} alt="" width="16" height="16" />
        <span>{HINT[phase]}</span>
      </p>
    </div>
  )
}
