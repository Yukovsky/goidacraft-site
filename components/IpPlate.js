import { useEffect, useRef, useState } from 'react'
import { useServerStatus } from '../lib/useServerStatus'

// Адрес сервера в виде строки из списка «Сетевой игры» Minecraft: значок, название, адрес, полоски связи и игроки.
// Вся строка копирует адрес. Если буфер обмена недоступен, адрес выделяется, чтобы скопировать его вручную.
async function writeClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch (_) { /* пробуем запасной путь */ }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch (_) {
    return false
  }
}

// Полоски связи как в списке серверов: пять ступенек, без сети красный крестик.
function Ping({ status }) {
  const text = status.state === 'online'
    ? (status.max ? `${status.online}/${status.max}` : String(status.online))
    : status.state === 'offline' ? 'не в сети' : status.state === 'loading' ? 'проверяем' : 'нет данных'
  return (
    <span className="srv-ping" data-state={status.state}>
      <span className="srv-players">{text}</span>
      {status.state === 'offline' ? (
        <svg className="srv-bars" viewBox="0 0 10 10" aria-hidden="true" shape-rendering="crispEdges">
          <path d="M1 1h2v2H1zM7 1h2v2H7zM3 3h2v2H3zM5 3h2v2H5zM3 5h2v2H3zM5 5h2v2H5zM1 7h2v2H1zM7 7h2v2H7z" />
        </svg>
      ) : (
        <svg className="srv-bars" viewBox="0 0 10 10" aria-hidden="true" shape-rendering="crispEdges">
          <path d="M0 8h1v2H0zM2 6h1v4H2zM4 4h1v6H4zM6 2h1v8H6zM8 0h1v10H8z" />
        </svg>
      )}
    </span>
  )
}

export default function IpPlate({ host, label, note, className = '' }) {
  const status = useServerStatus()
  const [state, setState] = useState('idle')
  const hostRef = useRef(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    setState('idle')
    const ok = await writeClipboard(host)
    if (ok) {
      requestAnimationFrame(() => setState('copied'))
      timer.current = setTimeout(() => setState('idle'), 1800)
      return
    }
    const sel = window.getSelection()
    const range = document.createRange()
    range.selectNodeContents(hostRef.current)
    sel.removeAllRanges()
    sel.addRange(range)
    setState('selected')
  }

  return (
    <div className={`srv${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className="srv-row"
        data-state={state}
        onClick={copy}
        aria-label={`Скопировать адрес ${host}${label ? `, ${label}` : ''}`}
      >
        <span className="srv-icon" aria-hidden="true">
          <img src="/assets/img/goidalogo.png" alt="" width="36" height="36" />
          <svg className="srv-icon-act" viewBox="0 0 12 12" shape-rendering="crispEdges">
            {state === 'copied'
              ? <path d="M10 2h1v1h-1zM9 3h2v1h-2zM8 4h2v1h-2zM1 5h1v1h-1zM7 5h2v1h-2zM1 6h2v1h-2zM6 6h2v1h-2zM2 7h2v1h-2zM5 7h2v1h-2zM3 8h3v1h-3zM4 9h1v1h-1z" />
              : <path d="M4 1h7v1h-7zM4 2h1v1h-1zM10 2h1v1h-1zM1 3h7v1h-7zM10 3h1v1h-1zM1 4h1v1h-1zM7 4h1v1h-1zM10 4h1v1h-1zM1 5h1v1h-1zM7 5h1v1h-1zM10 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM10 6h1v1h-1zM1 7h1v1h-1zM7 7h4v1h-4zM1 8h1v1h-1zM7 8h1v1h-1zM1 9h7v1h-7z" />}
          </svg>
        </span>
        <span className="srv-main">
          <span className="srv-name">{label || 'Гойдакрафт'}</span>
          <Ping status={status} />
          <span className="srv-host" ref={hostRef}>{host}</span>
          <span className="srv-act" aria-hidden="true">{state === 'copied' ? 'Скопировано' : 'Копировать'}</span>
          {note ? <span className="srv-note">{note}</span> : null}
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? `Адрес ${host} скопирован` : state === 'selected' ? `Адрес ${host} выделен, скопируйте его вручную` : ''}
      </span>
      {state === 'selected' ? <span className="srv-live">Выделено: нажмите Ctrl+C или ⌘C</span> : null}
    </div>
  )
}
