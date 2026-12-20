// Шестерня прежнего сайта (PNG). Крутится сама и доворачивается прокруткой страницы (--scroll-deg на <html>).
// k: множитель доворота (знак задаёт направление, пара сцепленных шестерён: k и -k * r1 / r2).
export default function Gear({ size = 120, kind = 'large', k = 1, dur = 30, reverse = false, dim = false, style, className = '' }) {
  return (
    <span
      className={`gear${dim ? ' is-dim' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--size': `${size}px`, '--k': k, '--dur': `${dur}s`, '--dir': reverse ? 'reverse' : 'normal', ...style }}
      aria-hidden="true"
    >
      <img src={`/assets/img/gear-${kind}.png`} alt="" width={size} height={size} loading="lazy" decoding="async" />
    </span>
  )
}

// Маленькая шестерня-пиктограмма для подписей.
export function GearIcon({ className = '' }) {
  return (
    <svg className={`gear-ic ${className}`} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M7 0h2v2.1l1.4.6 1.5-1.5 1.4 1.4-1.5 1.5.6 1.4H16v2h-2.1l-.6 1.4 1.5 1.5-1.4 1.4-1.5-1.5-1.4.6V16H7v-2.1l-1.4-.6-1.5 1.5-1.4-1.4 1.5-1.5-.6-1.4H0V7h2.1l.6-1.4-1.5-1.5 1.4-1.4 1.5 1.5L7 2.1zm1 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
      />
    </svg>
  )
}
