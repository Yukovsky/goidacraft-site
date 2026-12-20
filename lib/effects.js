import { useEffect, useState } from 'react'

// Единый ответ на вопрос «можно ли анимировать».
// Эффекты выключены, если в системе включено уменьшение движения
// или посетитель выключил их переключателем «Эффекты» в подвале.
// Первичное значение html[data-effects] ставит скрипт в _document до первой отрисовки.

const KEY = 'goida:effects'
const listeners = new Set()
const state = { reduced: false, userOff: false, ready: false }
let inited = false

function compute() {
  return !(state.reduced || state.userOff)
}

function emit() {
  const on = compute()
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.effects = on ? 'on' : 'off'
    document.documentElement.dataset.motion = state.reduced ? 'reduce' : 'full'
  }
  listeners.forEach((fn) => {
    try { fn(on) } catch (_) { /* слушатель не должен ронять остальных */ }
  })
}

function ensureInit() {
  if (inited || typeof window === 'undefined') return
  inited = true
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  state.reduced = mq.matches
  try { state.userOff = window.localStorage.getItem(KEY) === 'off' } catch (_) { /* приватный режим */ }
  state.ready = true
  const onChange = () => {
    state.reduced = mq.matches
    emit()
  }
  if (mq.addEventListener) mq.addEventListener('change', onChange)
  else if (mq.addListener) mq.addListener(onChange)
  emit()
}

export function effectsOn() {
  ensureInit()
  return state.ready && compute()
}

export function getEffectsState() {
  ensureInit()
  return { reduced: state.reduced, userOff: state.userOff, on: compute() }
}

export function setUserEffects(on) {
  ensureInit()
  state.userOff = !on
  try { window.localStorage.setItem(KEY, on ? 'on' : 'off') } catch (_) { /* приватный режим */ }
  emit()
}

export function subscribeEffects(fn) {
  ensureInit()
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}

// Хук: до гидратации эффекты считаются выключенными, поэтому сервер
// и первый кадр клиента всегда отдают статичную, полностью доступную страницу.
export function useEffectsOn() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    setOn(effectsOn())
    return subscribeEffects(setOn)
  }, [])
  return on
}

export function useEffectsState() {
  const [s, setS] = useState({ reduced: false, userOff: false, on: false })
  useEffect(() => {
    setS(getEffectsState())
    return subscribeEffects(() => setS(getEffectsState()))
  }, [])
  return s
}
