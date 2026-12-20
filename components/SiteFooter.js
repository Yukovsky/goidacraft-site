import Link from 'next/link'
import { LINKS, NAV } from '../lib/site'
import { setUserEffects, useEffectsState } from '../lib/effects'
import { IconBoosty, IconDiscord, IconTelegram, IconTelegramChat, IconTikTok, IconYouTube } from './Icons'
import Gear from './Gear'

export const SOCIALS = [
  { href: LINKS.channel, label: 'Канал', Icon: IconTelegram },
  { href: LINKS.chat, label: 'Чат', Icon: IconTelegramChat },
  { href: LINKS.discord, label: 'Discord', Icon: IconDiscord },
  { href: LINKS.youtube, label: 'YouTube', Icon: IconYouTube },
  { href: LINKS.tiktok, label: 'TikTok', Icon: IconTikTok },
  { href: LINKS.boosty, label: 'Boosty', Icon: IconBoosty },
]

export default function SiteFooter() {
  const fx = useEffectsState()
  return (
    <footer className="site-footer">
      <div className="drift" aria-hidden="true" />
      <Gear size={260} kind="large" k={0.4} dur={60} dim style={{ right: '-70px', bottom: '-90px' }} />
      <Gear size={130} kind="small" k={-0.8} dur={30} reverse dim style={{ right: '160px', bottom: '40px' }} />
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src="/assets/goida/title-snow.webp" alt="Гойдакрафт: Мёртвый снег" width="320" height="83" loading="lazy" />
            <p>Частный Minecraft-сервер на Create: Aeronautics. Поезда, дирижабли и тёплые окна станций среди вечной зимы.</p>
          </div>
          <nav aria-label="Разделы сайта в подвале">
            <p className="foot-title">Разделы</p>
            <ul className="foot-nav">
              {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <p className="foot-title">Сообщество</p>
            <div className="socials">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a key={label} className="social" href={href} target="_blank" rel="noopener noreferrer">
                  <Icon className="ic" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 Гойдакрафт. Не является официальным продуктом Minecraft, не одобрено и не связано с Mojang или Microsoft.</p>
          <button
            type="button"
            className="fx-toggle"
            aria-pressed={fx.on}
            disabled={fx.reduced}
            onClick={() => setUserEffects(!fx.on)}
            title={fx.reduced ? 'В системе включено уменьшение движения' : undefined}
          >
            <span className="fx-switch" aria-hidden="true" />
            <span>Снег и анимации{fx.reduced ? ' (выключены системой)' : ''}</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
