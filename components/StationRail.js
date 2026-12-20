import { useEffect, useRef, useState } from 'react'

// Рельс станций в левом поле широкого экрана: узлы-якоря разделов главной, заполнение по прокрутке.
// Прокрутку не перехватывает; на узких экранах и без мыши скрыт (CSS).
export default function StationRail({ stops }) {
  const fillRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    let raf = 0
    let tops = []
    const measure = () => {
      tops = stops.map((s) => {
        const el = document.getElementById(s.id)
        return el ? el.getBoundingClientRect().top + window.scrollY : 0
      })
    }
    const update = () => {
      raf = 0
      const probe = window.scrollY + window.innerHeight * 0.45
      let idx = 0
      for (let i = 0; i < tops.length; i++) if (probe >= tops[i]) idx = i
      const a = tops[idx] || 0
      const b = tops[idx + 1] || document.documentElement.scrollHeight
      const local = Math.min(1, Math.max(0, (probe - a) / Math.max(1, b - a)))
      const p = tops.length > 1 ? (idx + local) / (tops.length - 1) : 0
      if (fillRef.current) fillRef.current.style.setProperty('--p', Math.min(1, p).toFixed(4))
      setActive(idx)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    const onResize = () => { measure(); onScroll() }
    measure()
    update()
    const t = setTimeout(onResize, 800)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      clearTimeout(t)
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [stops])

  return (
    <nav className="station-rail" aria-label="Станции главной страницы">
      <span className="rail-track" aria-hidden="true"><span className="rail-fill" ref={fillRef} /></span>
      <ol>
        {stops.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`rail-stop${i === active ? ' is-active' : ''}${i < active ? ' is-passed' : ''}`}
              aria-current={i === active ? 'location' : undefined}
            >
              <span className="rail-node" aria-hidden="true" />
              <span className="rail-label">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
