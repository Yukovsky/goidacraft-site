import { useState } from 'react'
import { TRAILERS } from '../lib/site'
import { IconPlay } from './Icons'
import Gear from './Gear'

// Трейлер в латунной рамке: новый и старый сезон. Плеер YouTube грузится только после нажатия,
// ссылка на YouTube есть в самом плеере, отдельной кнопки нет.
export default function Trailer() {
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const v = TRAILERS[idx]

  return (
    <div className="trailer" data-reveal="zoom">
      <div className="trailer-machine" aria-hidden="true">
        <Gear size={150} kind="large" k={0.9} dur={36} style={{ left: '-62px', top: '-58px' }} />
        <Gear size={78} kind="small" k={-1.9} dur={18} reverse style={{ left: '74px', top: '-34px' }} />
        <Gear size={120} kind="large" k={-0.9} dur={44} reverse style={{ right: '-48px', bottom: '-46px' }} />
      </div>
      <div className="trailer-tabs" role="tablist" aria-label="Ролики">
        {TRAILERS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className="trailer-tab"
            onClick={() => { setIdx(i); setPlaying(false) }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="frame-brass trailer-frame">
        <span className="lamp lamp-l" aria-hidden="true" />
        <span className="lamp lamp-r" aria-hidden="true" />
        <div className="frame-inner trailer-screen">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
              title={v.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button type="button" className="trailer-facade" onClick={() => setPlaying(true)} aria-label={`Смотреть: ${v.title}`}>
              <img src={`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`} alt="" loading="lazy" decoding="async" width="1280" height="720" />
              <span className="facade-shade" aria-hidden="true" />
              <span className="play-btn" aria-hidden="true"><IconPlay className="ic" /></span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
