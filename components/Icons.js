// Пиктограммы на сетке 24 px, контур 1.75 px, цвет currentColor.
// Знаки соцсетей перенесены из прежнего подвала сайта без изменений.

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  focusable: 'false',
}

function Stroke({ children, w = 1.75, className }) {
  return (
    <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="square" strokeLinejoin="miter">
      {children}
    </svg>
  )
}

export function IconCopy({ className }) {
  return (
    <Stroke className={className}>
      <path d="M8 8h11v12H8z" />
      <path d="M5 16V4h11" />
    </Stroke>
  )
}

export function IconCheck({ className }) {
  return (
    <Stroke className={className} w={2}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Stroke>
  )
}

export function IconSearch({ className }) {
  return (
    <Stroke className={className}>
      <path d="M10.5 4a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13z" />
      <path d="M15.5 15.5L20 20" />
    </Stroke>
  )
}

export function IconExternal({ className }) {
  return (
    <Stroke className={className}>
      <path d="M13 5h6v6" />
      <path d="M19 5l-8 8" />
      <path d="M17 14v5H5V7h5" />
    </Stroke>
  )
}

export function IconDownload({ className }) {
  return (
    <Stroke className={className}>
      <path d="M12 4v11" />
      <path d="M7 10.5l5 5l5-5" />
      <path d="M5 19.5h14" />
    </Stroke>
  )
}

export function IconMenu({ className }) {
  return (
    <Stroke className={className} w={2}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Stroke>
  )
}

export function IconClose({ className }) {
  return (
    <Stroke className={className} w={2}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </Stroke>
  )
}

export function IconPlay({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

export function IconTelegram({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M22 4L2 11l6 3 9-6-7 8 9 6 3-18z" />
    </svg>
  )
}

export function IconTelegramChat({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.6 7.55c-.12.54-.44.67-.89.42l-2.46-1.81-1.18 1.14c-.13.13-.24.24-.49.24l.18-2.5 4.55-4.11c.2-.18-.04-.28-.31-.1l-5.62 3.54-2.42-.76c-.53-.16-.54-.53.11-.78l9.46-3.65c.44-.16.83.1.69.82z" />
    </svg>
  )
}

export function IconDiscord({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M19.27 5.33A18.5 18.5 0 0014.7 4l-.21.46c1.49.36 2.74.97 3.94 1.83-2.07-1-4.13-1.43-6.43-1.43s-4.36.43-6.43 1.43c1.2-.86 2.45-1.47 3.94-1.83L9.3 4a18.5 18.5 0 00-4.57 1.33C2.43 8.93 1.8 12.42 2.13 15.86A18.7 18.7 0 007.84 18.7l.46-.62a12 12 0 01-1.92-.95l.4-.31c3.7 1.74 7.7 1.74 11.36 0l.4.31c-.6.36-1.24.68-1.92.95l.46.62a18.7 18.7 0 005.71-2.84c.4-3.96-.46-7.42-3.52-10.53zM8.52 13.91c-.93 0-1.7-.86-1.7-1.91s.75-1.91 1.7-1.91c.94 0 1.71.86 1.7 1.91 0 1.05-.76 1.91-1.7 1.91zm6.97 0c-.93 0-1.7-.86-1.7-1.91s.75-1.91 1.7-1.91c.94 0 1.71.86 1.7 1.91 0 1.05-.76 1.91-1.7 1.91z" />
    </svg>
  )
}

export function IconYouTube({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M23 12s0-3.7-.46-5.48a2.78 2.78 0 00-1.95-1.96C18.8 4 12 4 12 4s-6.8 0-8.59.56A2.78 2.78 0 001.46 6.52C1 8.3 1 12 1 12s0 3.7.46 5.48a2.78 2.78 0 001.95 1.96C5.2 20 12 20 12 20s6.8 0 8.59-.56a2.78 2.78 0 001.95-1.96C23 15.7 23 12 23 12zM9.75 15.5v-7l6 3.5-6 3.5z" />
    </svg>
  )
}

export function IconTikTok({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.6c-1.3.1-2.5-.3-3.5-.9v5.6c0 3.2-2.6 5.8-5.8 5.8S5 17.4 5 14.2s2.6-5.8 5.8-5.8c.3 0 .5 0 .8.1v2.7c-.3-.1-.5-.1-.8-.1-1.7 0-3.1 1.4-3.1 3.1s1.4 3.1 3.1 3.1 3.1-1.4 3.1-3.1V3h2.8z" />
    </svg>
  )
}

export function IconArrow({ className }) {
  return (
    <Stroke className={className} w={2}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Stroke>
  )
}

export function IconBoosty({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M5.6 13.4 9.4 2h5.3l-1.6 4.9h.1c3.6.1 6.3 2.7 6.1 6.3-.3 4.3-4.2 8.8-9.3 8.8-4 0-6.2-2.8-4.4-8.6zm4.3 4.2c1.9 0 3.7-1.9 4-3.8.2-1.4-.8-2.4-2.3-2.4h-1l-1.6 4.8c-.4 1 .1 1.4.9 1.4z" />
    </svg>
  )
}

export function IconBook({ className }) {
  return (
    <Stroke className={className}>
      <path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" />
      <path d="M12 6v13.5" />
    </Stroke>
  )
}

export function IconPuzzle({ className }) {
  return (
    <Stroke className={className}>
      <path d="M5 8h3.5a2 2 0 1 1 4 0H16v3.5a2 2 0 1 1 0 4V19H5v-3.5a2 2 0 1 0 0-4z" />
    </Stroke>
  )
}

export function IconLock({ className }) {
  return (
    <Stroke className={className}>
      <path d="M6 11h12v9H6z" />
      <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
    </Stroke>
  )
}

export function IconUsers({ className }) {
  return (
    <Stroke className={className}>
      <path d="M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7z" />
      <path d="M3 20c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5" />
      <path d="M16 4.5a3.2 3.2 0 0 1 0 6.2M18 14.8c1.7.7 2.8 2.4 3 5.2" />
    </Stroke>
  )
}

export function IconInfo({ className }) {
  return (
    <Stroke className={className}>
      <path d="M12 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18z" />
      <path d="M12 10.5V17M12 7v.5" />
    </Stroke>
  )
}

export function IconRefresh({ className }) {
  return (
    <Stroke className={className}>
      <path d="M19 12a7 7 0 1 1-2.1-5" />
      <path d="M19 4v4.5h-4.5" />
    </Stroke>
  )
}

export function IconStar({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M12 2.5l2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.2l-6 3.3 1.4-6.6-4.9-4.5 6.6-.7z" />
    </svg>
  )
}

export function IconCrown({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z" />
      <path d="M5 19.5h14V21H5z" />
    </svg>
  )
}

export function IconNews({ className }) {
  return (
    <Stroke className={className}>
      <path d="M4 5h13v14H6a2 2 0 0 1-2-2z" />
      <path d="M17 9h3v8a2 2 0 0 1-2 2M7.5 8.5h6M7.5 12h6M7.5 15.5h4" />
    </Stroke>
  )
}

export function IconLantern({ className }) {
  return (
    <Stroke className={className}>
      <path d="M10 3h4M9 5h6l1 3H8z" />
      <path d="M8 8h8v10H8zM7 18h10v3H7z" />
      <path d="M12 11c1 1.2 1.2 2.4 0 4-1.2-1.6-1-2.8 0-4z" />
    </Stroke>
  )
}

// Узел линии «следа»: квадратный, как блок, а не круг.
export function TraceNode({ className, lit = false }) {
  return <span className={`trace-node${lit ? ' is-lit' : ''}${className ? ` ${className}` : ''}`} aria-hidden="true" />
}
