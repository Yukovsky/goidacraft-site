import { useEffect, useState } from 'react'
import { ADDRESSES } from './site'

// Статус по открытым данным api.mcsrvstat.us. ru. и eu. это два входа в один сервер,
// поэтому берём максимум, а не сумму. Без ответа пишем «Статус недоступен», ничего не придумываем.

const CACHE_MS = 300000
const TIMEOUT_MS = 8000
let cache = null
let cacheAt = 0
let inflight = null

async function fetchHost(host) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = ctrl ? setTimeout(() => ctrl.abort(), TIMEOUT_MS) : 0
  try {
    const r = await fetch(`https://api.mcsrvstat.us/3/${host}`, ctrl ? { signal: ctrl.signal } : undefined)
    if (!r.ok) return null
    return await r.json()
  } catch (_) {
    return null
  } finally {
    if (timer) clearTimeout(timer)
  }
}

async function load() {
  if (cache && Date.now() - cacheAt < CACHE_MS) return cache
  if (inflight) return inflight
  inflight = Promise.all(ADDRESSES.map((a) => fetchHost(a.host))).then((results) => {
    const reachable = results.filter(Boolean)
    let value
    if (!reachable.length) {
      value = { state: 'unknown', online: 0, max: 0 }
    } else {
      const up = reachable.filter((d) => d.online)
      value = up.length
        ? {
            state: 'online',
            online: up.reduce((m, d) => Math.max(m, d.players?.online ?? 0), 0),
            max: up.reduce((m, d) => Math.max(m, d.players?.max ?? 0), 0),
          }
        : { state: 'offline', online: 0, max: 0 }
    }
    cache = value
    cacheAt = Date.now()
    inflight = null
    return value
  })
  return inflight
}

export function statusText(s) {
  if (s.state === 'loading') return 'Проверяем статус…'
  if (s.state === 'online') return s.max ? `В сети, игроков: ${s.online} из ${s.max}` : `В сети, игроков: ${s.online}`
  if (s.state === 'offline') return 'Сервер не в сети'
  return 'Статус недоступен'
}

export function useServerStatus() {
  const [s, setS] = useState({ state: 'loading', online: 0, max: 0 })
  useEffect(() => {
    let alive = true
    const run = () => {
      if (document.hidden) return
      load().then((v) => { if (alive) setS(v) })
    }
    run()
    const t = setInterval(run, CACHE_MS)
    const onVis = () => { if (!document.hidden) run() }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      alive = false
      clearInterval(t)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return s
}
