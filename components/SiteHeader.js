import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ADDRESSES, NAV } from '../lib/site'
import { IconClose, IconMenu } from './Icons'
import IpPlate from './IpPlate'

// Шапка: прозрачная над первым кадром главной, после прокрутки плотная с размытием. На узких экранах меню на весь экран.
export default function SiteHeader({ overHero }) {
  const router = useRouter()
  const [solid, setSolid] = useState(!overHero)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(!overHero || window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [overHero])

  useEffect(() => {
    const close = () => setOpen(false)
    router.events.on('routeChangeStart', close)
    return () => router.events.off('routeChangeStart', close)
  }, [router.events])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const current = (href) => (href === '/' ? router.pathname === '/' : router.pathname.startsWith(href.replace(/\/$/, '')))

  return (
    <header className={`site-header${overHero ? ' over-hero' : ''}${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <div className="hdr-inner wrap">
        <Link href="/" className="brand" aria-label="Гойдакрафт, на главную">
          <img className="brand-mark" src="/assets/img/goidalogo.png" alt="" width="36" height="36" />
          <span className="brand-word">Гойдакрафт</span>
        </Link>
        <nav className="hdr-nav" aria-label="Разделы сайта">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="nav-link" aria-current={current(n.href) ? 'page' : undefined}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hdr-actions">
          <Link href="/connect/" className="btn btn-brass btn-sm">Играть</Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose className="ic" /> : <IconMenu className="ic" />}
          </button>
        </div>
      </div>
      <div className="mobile-menu" id="mobile-menu" aria-hidden={!open} inert={open ? undefined : ''}>
        <nav aria-label="Разделы сайта">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ '--i': i }}>
                <Link href={n.href} className="m-link" aria-current={current(n.href) ? 'page' : undefined}>
                  <span>{n.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="m-foot">
          {ADDRESSES.map((a) => <IpPlate key={a.host} host={a.host} label={a.label} />)}
        </div>
      </div>
    </header>
  )
}
