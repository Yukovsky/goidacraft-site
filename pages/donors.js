import Seo from '../components/Seo'
import SectionHead from '../components/SectionHead'
import SnowCrest from '../components/SnowCrest'
import Gear from '../components/Gear'
import Link from 'next/link'
import { IconBoosty } from '../components/Icons'
import { LINKS, SITE_URL } from '../lib/site'
// Подписчики Boosty-тарифа «Мастер Гойды»: длительность в месяцах.
// Файл обновляет мод GoidaBoosty по ленте платежей Boosty; руками не править.
import MASTERS_RAW from '../data/masters.json'

// Цена месяца подписки «Мастер Гойды» на Boosty: правь только здесь (как на прежней странице)
const BOOSTY_MONTH_PRICE = 567

const DONORS_RAW = [
  { nickname: 'byteswing', amount: 2000 },
  { nickname: 'ice3322', amount: 1700 },
  { nickname: 'PLYukari_Akiyama', amount: 3200 },
  { nickname: 'dzetsu', amount: 567.8 },
  { nickname: 'puredistortion', amount: 400 },
  { nickname: 'THE_MO0NS', amount: 397 },
  { nickname: 'MrFUSY', amount: 300 },
  { nickname: 'teramoccer', amount: 250 },
  { nickname: 'YANASRALL228', amount: 175.4 },
  { nickname: 'Sir_Trigletus', amount: 106 },
  { nickname: 'gergobro', amount: 215 },
  { nickname: 'drzvn', amount: 1250 },
  { nickname: 'igotnoonexdd', amount: 240 },
  { nickname: 'Dreemurrka', amount: 49 },
  { nickname: 'Reanoxall', amount: 500 },
  { nickname: 'Archk353', amount: 100 },
  { nickname: 'feekse', amount: 200 },
  { nickname: 'Gr1imm', amount: 136.3 },
  { nickname: 'kRe3k0_Solos', amount: 629 },
]

const DONORS = [...DONORS_RAW]
  .filter((d) => d.nickname && d.amount > 0)
  .sort((a, b) => b.amount - a.amount)

const MASTERS = [...MASTERS_RAW]
  .filter((m) => m.nickname && m.months > 0)
  .map((m) => ({ ...m, amount: m.months * BOOSTY_MONTH_PRICE }))
  .sort((a, b) => b.months - a.months)

const TOP = [
  ...DONORS.map((d) => ({ nickname: d.nickname, amount: d.amount, kind: 'donor' })),
  ...MASTERS.map((m) => ({ nickname: m.nickname, amount: m.amount, kind: 'master' })),
]
  .sort((a, b) => b.amount - a.amount)
  .slice(0, 5)

function pluralMonths(n) {
  const n10 = n % 10
  const n100 = n % 100
  if (n100 >= 11 && n100 <= 14) return 'месяцев'
  if (n10 === 1) return 'месяц'
  if (n10 >= 2 && n10 <= 4) return 'месяца'
  return 'месяцев'
}

const MEDALS = ['gold', 'silver', 'bronze']
// лёгкий наклон табличек, как будто их прикручивали руками
const TILT = [-0.8, 0.9, -0.5, 0.6, -0.9]

// длинные ники переносятся по подчёркиванию, а не посреди слова
function Nick({ name }) {
  const parts = name.split('_')
  return parts.map((p, i) => (i < parts.length - 1 ? <span key={i}>{p}_<wbr /></span> : <span key={i}>{p}</span>))
}

function Screws() {
  return <span className="screws" aria-hidden="true"><i /><i /><i /><i /></span>
}

export default function DonorsPage() {
  return (
    <>
      <Seo
        title="Доска почёта: доноры сервера Гойдакрафт"
        description="Игроки, которые поддержали сервер Гойдакрафт: пятёрка самых щедрых, «Мастера Гойды» и донатеры. Как попасть на доску почёта и поддержать проект на Boosty."
        path="/donors/"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Доска почёта сервера Гойдакрафт', url: `${SITE_URL}/donors/`, inLanguage: 'ru' }}
      />
      <section className="page-hero ph-donors" aria-labelledby="donors-title">
        <div className="ph-lights" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</div>
        <div className="wrap inner">
          <h1 id="donors-title" className="h-page" data-reveal>Доска <em>почёта</em></h1>
          <p className="lead" data-reveal style={{ '--d': 1 }}>Имена тех, на чьём угле крутятся серверные двигатели. Спасибо каждому: без вас долина стояла бы в темноте.</p>
        </div>
      </section>

      <section className="sec sec-top" aria-labelledby="top-title">
        <div className="bp-grid" aria-hidden="true" />
        <div className="wrap">
          <SectionHead id="top-title" center title={<>Главные <em>кочегары</em> сезона</>} />
          <ol className="podium">
            {TOP.map((d, i) => {
              return (
                <li key={d.nickname} className={`plaque rank-${i + 1}`} data-reveal style={{ '--d': i, '--r': `${TILT[i]}deg` }}>
                  <Screws />
                  {i < 3 ? <span className={`plaque-medal medal-${MEDALS[i]}`} aria-hidden="true">{i + 1}</span> : <span className="plaque-num" aria-hidden="true">№ {i + 1}</span>}
                  <span className="sr-only">Место {i + 1}: </span>
                  <span className="plaque-name"><Nick name={d.nickname} /></span>
                  <span className="plaque-kind">{d.kind === 'master' ? 'Мастер Гойды' : 'Донатер'}</span>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="sec sec-masters" aria-labelledby="masters-title">
        <Gear size={240} kind="large" k={0.5} dur={56} dim style={{ left: '-90px', top: '60px' }} />
        <div className="wrap">
          <SectionHead id="masters-title" title={<>Мастера <em>Гойды</em></>} lead="Те, кто поддерживает сервер подпиской каждый месяц. Чем дольше подписка, тем выше табличка." />
          {MASTERS.length ? (
            <ul className="masters">
              {MASTERS.map((m, i) => (
                <li key={m.nickname} className="master" data-reveal style={{ '--d': i % 3 }}>
                  <Screws />
                  <img className="master-gear" src="/assets/img/gear-small.png" alt="" width="40" height="40" aria-hidden="true" />
                  <span className="master-name"><Nick name={m.nickname} /></span>
                  <span className="master-months">{m.months} {pluralMonths(m.months)} поддержки</span>
                </li>
              ))}
            </ul>
          ) : <p className="body-text">Список пока пуст. Оформите подписку на Boosty, чтобы появиться здесь.</p>}
        </div>
      </section>

      <section className="sec sec-wall" aria-labelledby="wall-title">
        <div className="wrap">
          <SectionHead id="wall-title" title={<>Донатеры</>} lead="Каждый донат идёт на хостинг, домен и развитие сервера. Имена висят на стене станции." />
          {DONORS.length ? (
            <ul className="wall">
              {DONORS.map((d, i) => (
                <li key={d.nickname} className="tag" data-reveal style={{ '--d': i % 4 }}>
                  <span className="tag-screw" aria-hidden="true" />
                  <span className="tag-name"><Nick name={d.nickname} /></span>
                  <span className="tag-screw" aria-hidden="true" />
                </li>
              ))}
            </ul>
          ) : <p className="body-text">Список пока пуст. Свяжитесь с администрацией, чтобы появиться здесь.</p>}
        </div>
      </section>

      <section className="sec sec-support" aria-labelledby="support-title">
        <div className="wrap support">
          <div className="support-copy">
            <SectionHead id="support-title" title={<>Каждый дирижабль <em>летит на вашем угле</em></>}>
              <p className="body-text">Гойдакрафт держится на сообществе. Большая часть средств уходит на сервер, остальное на развитие проекта.</p>
            </SectionHead>
            <ul className="ways">
              <li data-reveal>
                <img className="pix way-ic" src="/assets/img/gear-small.png" alt="" width="40" height="40" />
                <div><h3>Подписка «Мастер Гойды»</h3><p>Место среди Мастеров, имя в ролике на YouTube, тикеты вне очереди и именной значок рядом с ником в игре.</p></div>
              </li>
              <li data-reveal style={{ '--d': 1 }}>
                <img className="pix way-ic" src="/assets/winter/items/amber.png" alt="" width="16" height="16" />
                <div><h3>Безвозмездный донат</h3><p>Любая сумма на развитие сервера. Речь именно о пожертвовании: покупка доступа, базовая подписка и «1 + 1» сюда не входят.</p></div>
              </li>
            </ul>
            <p className="muted small">Доступ к серверу оформляется отдельно: <Link href="/connect/#access" className="link">раздел «Доступ»</Link>.</p>
          </div>
          <div className="support-card frame-brass" data-reveal="right">
            <div className="frame-inner support-inner">
              <img className="pix support-ic" src="/assets/winter/items/hot_cocoa.png" alt="" width="16" height="16" />
              <p className="support-big">Поддержать проект</p>
              <p className="support-sub">Подписка или донат через Boosty</p>
              <a href={LINKS.boosty} target="_blank" rel="noopener noreferrer" className="btn btn-brass btn-lg btn-title btn-crest">
                <SnowCrest seed="donors-boosty" />
                <IconBoosty className="ic" />
                <span>Открыть Boosty</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
