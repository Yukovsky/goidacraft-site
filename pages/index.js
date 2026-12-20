import { useEffect, useState } from 'react'
import Link from 'next/link'
import Seo from '../components/Seo'
import HeroScene from '../components/HeroScene'
import Trailer from '../components/Trailer'
import SlopeScanner from '../components/SlopeScanner'
import NightLake from '../components/NightLake'
import StationRail from '../components/StationRail'
import SectionHead from '../components/SectionHead'
import SnowCrest from '../components/SnowCrest'
import IpPlate from '../components/IpPlate'
import Gear from '../components/Gear'
import { SOCIALS } from '../components/SiteFooter'
import { IconArrow, IconBoosty, IconNews } from '../components/Icons'
import { ADDRESSES, LINKS, RELEASE, SITE_URL } from '../lib/site'
import { loadIssues, readableDate } from '../lib/newspaper'

const STOPS = [
  { id: 'valley', label: 'Долина' },
  { id: 'trailer', label: 'Трейлер' },
  { id: 'stations', label: 'Станции' },
  { id: 'season', label: 'Контент сезона' },
  { id: 'slope', label: 'Склон' },
  { id: 'lake', label: 'Озеро' },
  { id: 'people', label: 'Жители' },
  { id: 'join', label: 'Подключение' },
]

const FEATURES = [
  {
    id: 'mech', cls: 'f-mech', title: 'Шестерни и цеха',
    text: 'Create крутит валы, прессы и конвейеры. Электросеть, цифровой склад и автоматическая кухня растут из одного вала.',
    items: ['precision_mechanism', 'brass_hand', 'copper_coil'], href: '/mods/?group=mech',
  },
  {
    id: 'sky', cls: 'f-sky', title: 'Дирижабли над долиной',
    text: 'Create Aeronautics собирает из блоков корабли, которые летят одним целым. Своя палуба, свой маршрут.',
    items: ['goggles', 'sturdy_sheet'], href: '/mods/?group=sky', art: '/assets/img/hero-bg.webp',
  },
  {
    id: 'rail', cls: 'f-rail', title: 'Поезда между станциями',
    text: 'Пути, стрелки, семафоры и вокзалы Steam ’n’ Rails связывают станции долины.',
    items: [], href: '/mods/?group=sky', art: '/assets/img/train.png',
  },
  {
    id: 'magic', cls: 'f-magic', title: 'Магия узоров',
    text: 'Hex Casting чертит заклинания на сетке, Iron’s Spells даёт школы и посохи. Чары дружат с механизмами.',
    items: ['staff-oak', 'ice_spell_book', 'amethyst_dust'], href: '/mods/?group=magic',
  },
  {
    id: 'night', cls: 'f-night', title: 'Ночные гости',
    text: 'Vampirism превращает ночь в отдельную историю: вампиры, охотники и кровь в бутылках.',
    items: ['vampire_fang', 'vampire_blood_bottle', 'blood_bottle_9'], href: '#lake',
  },
  {
    id: 'life', cls: 'f-life', title: 'Тёплый быт',
    text: 'Какао у печки, пекарня и винодельня, плёночные фотоаппараты, пластинки со своей музыкой и голосовой чат.',
    items: ['hot_cocoa', 'apple_pie_slice', 'camera-camera_gui'], href: '/mods/?group=life',
  },
]

const ORE_FACTS = [
  { title: 'Руды в недрах мало', text: 'Обычные жилы попадаются редко и мелкие: шахта наугад сезон не прокормит.', icon: 'items/amethyst_dust.png' },
  { title: 'Крупные залежи спрятаны', text: 'Большие месторождения лежат под породой. Подсказку дают образцы руды на поверхности склонов.', icon: 'items/copper_coil.png' },
  { title: 'Геосканер показывает место', text: 'Прибор из серверного мода GoidaOres находит залежь до того, как начнёшь копать. Дальше экспедиция.', icon: 'scan/idle.png' },
]

function LatestIssue() {
  const [issue, setIssue] = useState(null)
  const [state, setState] = useState(RELEASE.newspaperPublished ? 'loading' : 'soon')
  useEffect(() => {
    if (!RELEASE.newspaperPublished) return
    let alive = true
    loadIssues()
      .then((list) => { if (alive) { setIssue(list[list.length - 1] || null); setState(list.length ? 'ready' : 'empty') } })
      .catch(() => { if (alive) setState('error') })
    return () => { alive = false }
  }, [])
  return (
    <article className="paper-card" data-reveal="left">
      <div className="paper-sheet">
        <p className="paper-mast">Гойдакрафт</p>
        <p className="paper-sub">Серверная газета</p>
        <div className="paper-rule" aria-hidden="true" />
        {state === 'soon' ? (
          <>
            <p className="paper-num">Новый сезон</p>
            <p className="paper-title">Выпусков пока нет — ждём первых свершений в долине</p>
          </>
        ) : state === 'ready' && issue ? (
          <>
            <p className="paper-num">Выпуск {issue.num}</p>
            {issue.date ? <p className="paper-date">{readableDate(issue.date)}</p> : null}
            {issue.title ? <p className="paper-title">{issue.title}</p> : null}
          </>
        ) : (
          <p className="paper-num">{state === 'loading' ? 'Свежий выпуск…' : 'Архив выпусков'}</p>
        )}
        <div className="paper-cols" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <Link href={issue ? `/newspaper/?issue=${issue.num}` : '/newspaper/'} className="btn btn-ink">
          <IconNews className="ic" />
          <span>{state === 'soon' ? 'О газете' : issue ? 'Читать выпуск' : 'Открыть газету'}</span>
        </Link>
      </div>
    </article>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        title="Гойдакрафт, Minecraft-сервер на Create: Aeronautics"
        description="Частный Minecraft-сервер Гойдакрафт: Create, дирижабли Create Aeronautics, поезда, магия и вампиры в заснеженной долине. Адреса ru.goidacraft.online и eu.goidacraft.online, Minecraft 1.21.1."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Гойдакрафт',
          url: `${SITE_URL}/`,
          inLanguage: 'ru',
          description: 'Частный Minecraft-сервер на Create: Aeronautics.',
        }}
      />
      <StationRail stops={STOPS} />
      <HeroScene id="valley" />

      {/* Трейлер */}
      <section className="sec sec-trailer" id="trailer" aria-labelledby="trailer-title">
        <div className="bp-grid" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className="wrap">
          <SectionHead
            id="trailer-title"
            center
            title={<>Посмотри, как <em>гудит</em> долина</>}
            lead="Поезда, корабли, стройки и люди сервера. Пара минут, и понятно, куда ты попадёшь."
          />
          <Trailer />
        </div>
      </section>

      {/* Станции */}
      <section className="sec sec-stations" id="stations" aria-labelledby="stations-title">
        <div className="aurora" aria-hidden="true" />
        <div className="wrap">
          <div className="stations-top">
            <SectionHead
              id="stations-title"
              title={<>Жить у станции <em>или уйти в снег</em></>}
              lead="Пять станций связаны железной дорогой. За их огнями начинается свободная зона."
            />
            <svg className="route" viewBox="0 0 600 120" aria-hidden="true" data-reveal>
              <polyline className="route-bed" points="20,92 140,52 270,74 400,30 580,60" />
              <polyline className="route-line" points="20,92 140,52 270,74 400,30 580,60" />
              {[[20, 92], [140, 52], [270, 74], [400, 30], [580, 60]].map(([x, y], i) => (
                <g key={i} className="route-stop" style={{ '--i': i }}>
                  <circle cx={x} cy={y} r="14" className="route-glow" />
                  <rect x={x - 6} y={y - 6} width="12" height="12" className="route-node" transform={`rotate(45 ${x} ${y})`} />
                </g>
              ))}
            </svg>
          </div>

          <div className="zones">
            <article className="zone zone-warm" data-reveal="left">
              <div className="zone-art" style={{ backgroundImage: 'url(/assets/goida/station.webp)' }} aria-hidden="true" />
              <div className="zone-body">
                <p className="zone-tag">У станции</p>
                <h3 className="h-card">Тепло, свет и соседи</h3>
                <p>Мастерские и кухни, торговля у перрона, общие стройки и газета, которую пишут сами жители. Здесь спокойно: споры решают словами.</p>
              </div>
            </article>
            <article className="zone zone-cold" data-reveal="right">
              <div className="zone-art zone-sky" aria-hidden="true">
                <img className="zone-ship" src="/assets/goida/ship-courier-dusk.webp" alt="" width="1100" height="691" loading="lazy" decoding="async" />
              </div>
              <div className="zone-body">
                <p className="zone-tag">Свободная зона</p>
                <h3 className="h-card">Экспедиции и свои правила</h3>
                <p>Руды в недрах мало, крупные залежи приходится искать. Туда уходят на кораблях и поездах, за жилами и приключениями. Где проходит граница, расскажем вместе с правилами сезона.</p>
              </div>
            </article>
          </div>

        </div>
      </section>

      {/* Контент сезона */}
      <section className="sec sec-season" id="season" aria-labelledby="season-title">
        <div className="track" aria-hidden="true" />
        <div className="wrap">
          <div className="season-head">
            <SectionHead
              id="season-title"
              title={<>Контент <em>сезона</em></>}
              lead="Что ждёт в сборке этой зимой: от первой шестерни до гостя у озера."
            />
            <Link href="/mods/" className="hero-link season-all"><span>Все моды сборки</span><IconArrow className="ic" /></Link>
          </div>
          <div className="features">
            {FEATURES.map((f, i) => {
              const inner = (
                <>
                  {f.art ? <span className="feat-art" style={{ backgroundImage: `url(${f.art})` }} aria-hidden="true" /> : null}
                  <span className="feat-body">
                    {f.items.length ? (
                      <span className="feat-items" aria-hidden="true">
                        {f.items.map((it) => (
                          <span key={it} className="item-slot"><img src={`/assets/winter/items/${it}.png`} alt="" width="48" height="48" loading="lazy" /></span>
                        ))}
                      </span>
                    ) : null}
                    <span className="feat-title">{f.title}</span>
                    <span className="feat-text">{f.text}</span>
                    <span className="feat-go"><span>{f.href.startsWith('#') ? 'Спуститься к озеру' : 'Моды раздела'}</span><IconArrow className="ic" /></span>
                  </span>
                </>
              )
              return f.href.startsWith('#') ? (
                <a key={f.id} href={f.href} className={`feat ${f.cls}`} data-reveal style={{ '--d': i % 3 }}>{inner}</a>
              ) : (
                <Link key={f.id} href={f.href} className={`feat ${f.cls}`} data-reveal style={{ '--d': i % 3 }}>{inner}</Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Склон */}
      <section className="sec sec-slope" id="slope" aria-labelledby="slope-title">
        <div className="drift drift-top" style={{ '--drift-color': '#0c1238' }} aria-hidden="true" />
        <div className="wrap">
          <div className="slope-head">
            <SectionHead
              id="slope-title"
              title={<>Под снегом <em>есть медь</em></>}
              lead="Руду здесь не находят случайно: её ищут, а потом едут добывать."
            />
            <ul className="ore-facts" data-reveal>
              {ORE_FACTS.map((f) => (
                <li key={f.title}>
                  <img className="pix" src={`/assets/winter/${f.icon}`} alt="" width="32" height="32" loading="lazy" />
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <SlopeScanner />
        </div>
      </section>

      {/* Озеро */}
      <section className="sec sec-lake" id="lake" aria-labelledby="lake-title">
        <div className="eclipse-glow" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className="wrap-wide">
          <SectionHead
            id="lake-title"
            center
            title={<>Ночью у озера <em className="blood">кто-то есть</em></>}
            lead="Когда луна закрывает солнце, на лёд опускается гость с крыльями. Подойдите ближе, если не боитесь."
          />
          <NightLake />
          <div className="lake-links" data-reveal>
            <Link href="/mods/?group=vampire" className="btn btn-blood">
              <img className="pix btn-pix" src="/assets/winter/items/vampire_fang.png" alt="" width="24" height="24" />
              <span>Ночные гости в сборке</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Жители */}
      <section className="sec sec-people" id="people" aria-labelledby="people-title">
        <div className="bp-grid" aria-hidden="true" />
        <div className="wrap people-grid">
          <LatestIssue />
          <div className="people-copy">
            <SectionHead
              id="people-title"
              title={<>Соседи, <em>с которыми не страшно</em> зимовать</>}
            >
              <p className="body-text">Здесь строят вместе, торгуют у перронов и спорят о маршрутах поездов прямо в голосовом чате. Мастерские открыты, соседи помогут с первой шестерней.</p>
              <p className="body-text">О громких событиях пишет своя газета: репортажи, интервью и снимки с внутриигровых фотоаппаратов. Новые выпуски выходят в канале.</p>
            </SectionHead>
            <div className="people-socials socials" data-reveal>
              {SOCIALS.map(({ href, label, Icon }) => (
                <a key={label} className="social" href={href} target="_blank" rel="noopener noreferrer">
                  <Icon className="ic" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Подключение */}
      <section className="sec sec-join" id="join" aria-labelledby="join-title">
        <div className="join-art" aria-hidden="true" />
        <Gear size={220} kind="large" k={0.7} dur={46} dim style={{ left: '-80px', top: '40px' }} />
        <Gear size={110} kind="small" k={-1.4} dur={22} reverse dim style={{ left: '118px', top: '150px' }} />
        <div className="wrap join-grid">
          <div className="join-copy">
            <SectionHead
              id="join-title"
              title={<>Окна станции <em>уже горят</em></>}
              lead="Доступ оформляется на Boosty. Дальше лаунчер или сборка, адрес и «Играть»."
            />
            <div className="btn-row" data-reveal>
              <Link href="/connect/" className="btn btn-brass btn-lg btn-title btn-crest">
                <SnowCrest seed="join-connect" />
                <span>Как подключиться</span>
              </Link>
              <a href={LINKS.boosty} target="_blank" rel="noopener noreferrer" className="btn btn-frost btn-lg">
                <IconBoosty className="ic" />
                <span>Доступ на Boosty</span>
              </a>
            </div>
          </div>
          <div className="join-plates" data-reveal="right">
            {ADDRESSES.map((a) => (
              <IpPlate key={a.host} host={a.host} label={a.label} note={a.note} />
            ))}
            <p className="srv-hint">Нажмите на строку, и адрес скопируется.</p>
          </div>
        </div>
      </section>
    </>
  )
}
