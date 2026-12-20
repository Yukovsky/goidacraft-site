import Link from 'next/link'
import Seo from '../components/Seo'
import SectionHead from '../components/SectionHead'
import SnowCrest from '../components/SnowCrest'
import IpPlate from '../components/IpPlate'
import { IconArrow, IconBoosty, IconDiscord, IconDownload, IconTelegram, IconTelegramChat } from '../components/Icons'
import { ADDRESSES, BUILD, LINKS, RELEASE, SITE_URL } from '../lib/site'

// Условия доступа перенесены с прежней страницы без изменений.
const TARIFFS = [
  {
    id: 'standard', name: 'Стандартный', price: '167', lead: 'Играете как обычно.',
    points: ['Доступ к серверу.', 'Оформляется бандлом на Boosty.', 'Акция «Приведи друга» на этот вариант не распространяется.'],
  },
  {
    id: 'duo', name: '1 + 1', price: '234', lead: 'Доступ себе и другу.',
    points: ['Доступ сразу для двух человек.', 'Равная ответственность: бан или вина одного касается обоих.', 'Позвать кого-то ещё по этому варианту нельзя.', 'Подписка на Boosty: её можно отменить или продолжить поддерживать проект.'],
  },
  {
    id: 'extended', name: 'Расширенный', price: '567', lead: 'Доступ с привилегиями и местом в истории сервера.', featured: true,
    points: ['Право позже привести одного друга с равной ответственностью.', 'Тикеты рассматриваются вне очереди.', 'Имя на доске почёта и в ролике на YouTube.', 'Именной значок рядом с ником в игре.', 'Привилегии могут дополняться.', 'Подписка на Boosty: её можно отменить или продолжить поддерживать проект.'],
  },
]

const STEPS = [
  {
    title: 'Оформите доступ и привяжите ник',
    text: <>Оформите доступ на Boosty (варианты ниже, в разделе <a href="#access" className="link">«Доступ»</a>). Затем напишите боту <strong>Goida DI</strong> в личные сообщения в <a href={LINKS.discord} target="_blank" rel="noopener noreferrer" className="link">Discord</a>: <code>/verify</code> → код в комментарий на Boosty → <code>/verify_confirm</code> → <code>/pass ваш_ник</code>. Доступ откроется автоматически в течение 15 секунд.</>,
    item: 'sturdy_sheet',
  },
  {
    title: 'Скачайте сборку',
    text: <>Сборка лежит на Google Диске (<code>.mrpack</code> для Modrinth / Prism и полный <code>.zip</code>) — кнопка справа в блоке «Сборка зимнего сезона». Фирменный лаунчер подключим чуть позже.</>,
    item: 'precision_mechanism',
  },
  { title: 'Нажмите «Играть»', text: 'Первый запуск долгий: игра собирает кэш модов. Дальше быстрее.', item: 'goggles' },
  { title: 'Добавьте адрес', text: <>В «Сетевой игре» добавьте <code>ru.goidacraft.online</code> или <code>eu.goidacraft.online</code>. Нажмите на строку сервера справа, и адрес скопируется. При первом входе придумайте пароль.</>, item: 'hot_cocoa' },
]

const HELP = [
  { title: 'Discord', text: 'Сообщество, поддержка и тикеты.', href: LINKS.discord, Icon: IconDiscord, c: '#8e9bff' },
  { title: 'Чат в Telegram', text: 'Быстрые вопросы и голосовые.', href: LINKS.chat, Icon: IconTelegramChat, c: '#8fd8ff' },
  { title: 'Канал', text: 'Анонсы, обновления и выпуск сборки.', href: LINKS.channel, Icon: IconTelegram, c: '#5fc4f0' },
]

export default function ConnectPage() {
  const released = RELEASE.winterBuildPublished && (RELEASE.driveUrl || RELEASE.zipUrl || RELEASE.mrpackUrl || RELEASE.launcherUrl)
  return (
    <>
      <Seo
        title="Подключение к Гойдакрафту: адреса, сборка и доступ"
        description={`Как попасть на сервер Гойдакрафт: доступ через Boosty, адреса ru.goidacraft.online (СНГ) и eu.goidacraft.online (ЕС), Minecraft ${BUILD.minecraft}, сборка через лаунчер или вручную.`}
        path="/connect/"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Подключение к серверу Гойдакрафт', url: `${SITE_URL}/connect/`, inLanguage: 'ru' }}
      />
      <section className="page-hero ph-connect" aria-labelledby="connect-title" style={{ '--ph-op': 0.5, '--ph-pos': '70% 50%' }}>
        <div className="page-hero-art" style={{ backgroundImage: 'url(/assets/goida/station.webp)' }} aria-hidden="true" />
        <div className="wrap inner">
          <h1 id="connect-title" className="h-page" data-reveal>Подключение</h1>
          <p className="lead" data-reveal style={{ '--d': 1 }}>Четыре шага от Boosty до перрона. Если доступ уже есть, нажмите на строку сервера ниже, и адрес скопируется.</p>
        </div>
      </section>

      <section className="sec sec-route" aria-label="Путь подключения и адреса">
        <div className="bp-grid" aria-hidden="true" />
        <div className="wrap route-grid">
          <div className="route-main">
            <SectionHead title={<>Путь <em>нового игрока</em></>} />
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className="step" data-reveal style={{ '--d': i }}>
                  <span className="step-slot" aria-hidden="true"><img className="pix" src={`/assets/winter/items/${s.item}.png`} alt="" width="16" height="16" /></span>
                  <div className="step-body">
                    <h3 className="step-title"><span className="step-n">{i + 1}</span>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="route-side" id="addresses" aria-labelledby="addr-title">
            <div className="addr-block" data-reveal="right">
              <h2 id="addr-title" className="side-title">Адреса сервера</h2>
              {ADDRESSES.map((a) => <IpPlate key={a.host} host={a.host} label={a.label} note={a.note} />)}
              <p className="srv-hint">Нажмите на строку, и адрес скопируется.</p>
            </div>
            <div className="build-card" id="install" data-reveal="right" style={{ '--d': 1 }}>
              <div className="build-head">
                <span className="build-slot" aria-hidden="true"><img className="pix" src="/assets/winter/items/precision_mechanism.png" alt="" width="16" height="16" /></span>
                <div>
                  <h2 className="side-title">Сборка зимнего сезона</h2>
                  <p className="build-state">{released ? 'Опубликована, можно качать.' : 'Готовится к выпуску.'}</p>
                </div>
              </div>
              <dl className="build-facts">
                <div><dt>Игра</dt><dd>Minecraft {BUILD.minecraft}</dd></div>
                <div><dt>Загрузчик</dt><dd>{BUILD.loader}</dd></div>
                <div><dt>Состав</dt><dd><Link href="/mods/" className="link">карта модов</Link></dd></div>
              </dl>
              {released ? (
                <div className="build-actions">
                  {RELEASE.launcherUrl ? <a className="btn btn-brass" href={RELEASE.launcherUrl}><IconDownload className="ic" /><span>Лаунчер для Windows</span></a> : null}
                  {RELEASE.driveUrl ? <a className="btn btn-brass" href={RELEASE.driveUrl} target="_blank" rel="noopener noreferrer"><IconDownload className="ic" /><span>Скачать сборку (Google Диск)</span></a> : null}
                  {RELEASE.zipUrl ? <a className="btn btn-frost" href={RELEASE.zipUrl}><IconDownload className="ic" /><span>ZIP-архив</span></a> : null}
                  {RELEASE.mrpackUrl ? <a className="btn btn-frost" href={RELEASE.mrpackUrl}><IconDownload className="ic" /><span>.mrpack</span></a> : null}
                </div>
              ) : (
                <>
                  <p className="build-note">Лаунчер и архивы появятся здесь в день выпуска. О выходе напишем в канале.</p>
                  <div className="build-actions">
                    <a className="btn btn-frost" href={LINKS.channel} target="_blank" rel="noopener noreferrer"><IconTelegram className="ic" /><span>Следить за выпуском</span></a>
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      <section className="sec sec-access" id="access" aria-labelledby="access-title">
        <div className="aurora" aria-hidden="true" />
        <div className="wrap">
          <SectionHead
            id="access-title"
            center
            title={<>Билет <em>на перрон</em></>}
            lead="Доступ к серверу оформляется на Boosty. Поддержка проекта и место на доске почёта идут отдельно."
          />
          <div className="tickets">
            {TARIFFS.map((t, i) => (
              <article key={t.id} className={`ticket${t.featured ? ' is-featured' : ''}`} aria-labelledby={`t-${t.id}`} data-reveal style={{ '--d': i }}>
                <h3 id={`t-${t.id}`} className="ticket-name">{t.name}</h3>
                <p className="ticket-lead">{t.lead}</p>
                <p className="ticket-price">{t.price} <span>₽</span></p>
                <ul className="ticket-list">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="access-cta" data-reveal>
            <a href={LINKS.boosty} target="_blank" rel="noopener noreferrer" className="btn btn-brass btn-lg btn-title btn-crest">
              <SnowCrest seed="connect-boosty" />
              <IconBoosty className="ic" />
              <span>Оформить на Boosty</span>
            </a>
          </div>

          <div className="friend" data-reveal>
            <h3 className="friend-title">Приведи друга</h3>
            <p className="friend-text">Для проверенных игроков акция действует. Администрация вправе отказать, если у человека испорчена репутация: временные баны, замечания, громкие скандалы или жалобы от других поселений.</p>
          </div>
        </div>
      </section>

      <section className="sec sec-help" id="help" aria-labelledby="help-title">
        <div className="wrap">
          <SectionHead id="help-title" title={<>Застряли? <em>Спросите людей</em></>} lead="Отвечают игроки и администрация. Лучше всего описать проблему и приложить лог." />
          <ul className="help-list">
            {HELP.map((h, i) => (
              <li key={h.title} data-reveal style={{ '--d': i }}>
                <a className="help-row" href={h.href} target="_blank" rel="noopener noreferrer" style={{ '--c': h.c }}>
                  <h.Icon className="ic help-ic" />
                  <span className="help-title">{h.title}</span>
                  <span className="help-text">{h.text}</span>
                  <IconArrow className="ic help-go" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
