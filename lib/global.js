import { effectsOn, subscribeEffects } from './effects'

// Общие эффекты страницы: появление блоков при прокрутке и доворот шестерён от прокрутки.
// Один наблюдатель и один слушатель прокрутки на весь сайт; вызывать заново после смены маршрута.
let io = null

export function scanReveal() {
  if (typeof window === 'undefined') return
  window.__goidaReveal = true
  const root = document.documentElement
  const items = document.querySelectorAll('[data-reveal]:not(.is-in)')
  if (!effectsOn() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'))
    return
  }
  if (!io) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  }
  items.forEach((el) => io.observe(el))
  root.dataset.reveal = 'ready'
}

export function initGlobal() {
  const root = document.documentElement
  let raf = 0
  const onScroll = () => {
    if (raf) return
    raf = requestAnimationFrame(() => {
      raf = 0
      root.style.setProperty('--scroll-deg', `${(window.scrollY * 0.12).toFixed(1)}deg`)
    })
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  const unsub = subscribeEffects((on) => { if (!on) document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in')) })
  return () => {
    window.removeEventListener('scroll', onScroll)
    if (raf) cancelAnimationFrame(raf)
    unsub()
  }
}
