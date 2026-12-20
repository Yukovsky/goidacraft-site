import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import Seo from '../components/Seo'
import SectionHead from '../components/SectionHead'
import ModMap, { GROUP_COLORS } from '../components/ModMap'
import Gear from '../components/Gear'
import { IconClose, IconSearch } from '../components/Icons'
import { COUNTS, GROUPS, GROUP_MAP, MODS } from '../data/mods'
import { BUILD, SITE_URL } from '../lib/site'

const norm = (s) => s.toLowerCase().replace(/ё/g, 'е').replace(/[’'`]/g, '')

const PAGE = 36 // без фильтра сначала показываем часть списка, остальное по кнопке

const GROUP_COUNTS = MODS.reduce((acc, m) => { acc[m.group] = (acc[m.group] || 0) + 1; return acc }, {})

export default function ModsPage() {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [group, setGroup] = useState(null)
  const [all, setAll] = useState(false)

  // состояние фильтра живёт в адресе: /mods/?group=vampire&q=create
  useEffect(() => {
    if (!router.isReady) return
    const g = typeof router.query.group === 'string' && GROUP_MAP[router.query.group] ? router.query.group : null
    setGroup(g)
    setQ(typeof router.query.q === 'string' ? router.query.q : '')
  }, [router.isReady]) // eslint-disable-line react-hooks/exhaustive-deps

  const sync = (nextGroup, nextQ) => {
    const query = {}
    if (nextGroup) query.group = nextGroup
    if (nextQ) query.q = nextQ
    router.replace({ pathname: router.pathname, query }, undefined, { shallow: true, scroll: false }).catch(() => {})
  }
  const pick = (g) => { setGroup(g); sync(g, q) }
  // на карте выбор ветки сразу показывает её список
  const pickFromMap = (g) => {
    pick(g)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => document.getElementById('mods-list')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }))
  }
  const onQuery = (v) => { setQ(v); sync(group, v) }
  const reset = () => { setGroup(null); setQ(''); sync(null, '') }

  const list = useMemo(() => {
    const nq = norm(q.trim())
    return MODS.filter((m) => {
      if (group) { if (m.group !== group) return false } else if (m.lib && !nq) return false
      if (!nq) return true
      return norm(`${m.name} ${m.desc} ${m.aliases} ${GROUP_MAP[m.group].chip}`).includes(nq)
    })
  }, [q, group])

  const g = group ? GROUP_MAP[group] : null
  return (
    <>
      <Seo
        title="Моды сборки Гойдакрафта: карта модов"
        description={`Карта модов сервера Гойдакрафт: Create, Create Aeronautics, поезда, Hex Casting, Iron’s Spells, Vampirism, кухня и быт. ${COUNTS.mods} модов и ${COUNTS.libs} библиотек, Minecraft ${BUILD.minecraft}.`}
        path="/mods/"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Моды сборки Гойдакрафт', url: `${SITE_URL}/mods/`, inLanguage: 'ru' }}
      />
      <section className="page-hero ph-mods" aria-labelledby="mods-title">
        <div className="bp-grid" aria-hidden="true" />
        <img className="ph-ship" src="/assets/goida/ship-classic.webp" alt="" width="900" height="608" aria-hidden="true" />
        <Gear size={200} kind="large" k={0.6} dur={50} style={{ right: '6%', bottom: '-70px' }} />
        <Gear size={100} kind="small" k={-1.2} dur={24} reverse style={{ right: 'calc(6% + 182px)', bottom: '-6px' }} />
        <div className="wrap inner">
          <h1 id="mods-title" className="h-page" data-reveal>Моды <em>сборки</em></h1>
          <p className="lead" data-reveal style={{ '--d': 2 }}>Всё держится на Create: от вала расходятся корабли, кухня и квесты. Магия, ночные гости и экспедиции живут своими ветками и цепляются друг за друга мостиками.</p>
          <p className="ph-facts" data-reveal style={{ '--d': 3 }}>
            <b>{COUNTS.mods}</b> модов и <b>{COUNTS.libs}</b> библиотек для Minecraft <b>{BUILD.minecraft}</b> на {BUILD.loader}.
          </p>
        </div>
      </section>

      <section className="sec sec-map" aria-labelledby="map-title">
        <div className="wrap">
          <SectionHead
            id="map-title"
            title={<>Нажми на ветку, <em>чтобы раскрыть её</em></>}
            lead="Сплошные линии ведут к веткам на основе Create. Пунктир связывает отдельные ветки, на нём подписаны моды-мостики."
          />
          <ModMap counts={GROUP_COUNTS} active={group} onPick={pickFromMap} />
        </div>
      </section>

      <section className="sec sec-list" id="mods-list" aria-labelledby="list-title">
        <div className="wrap">
          <div className="list-head">
            <h2 id="list-title" className="h-section">{g ? g.title : 'Все моды'}</h2>
            <label className="search">
              <IconSearch className="ic" />
              <span className="sr-only">Поиск по модам</span>
              <input
                type="search"
                value={q}
                onChange={(e) => onQuery(e.target.value)}
                placeholder="Поиск: дирижабль, кухня, Create…"
                autoComplete="off"
                spellCheck="false"
              />
              {q ? (
                <button type="button" className="search-clear" onClick={() => onQuery('')} aria-label="Очистить поиск"><IconClose className="ic" /></button>
              ) : null}
            </label>
            <p className="body-text list-text">{g ? g.text : 'Игровые моды сборки без технических библиотек. Библиотеки собраны в отдельный фильтр.'}</p>
          </div>
          <div className="chips" role="group" aria-label="Ветки сборки">
            <button type="button" className="chip" aria-pressed={!group} onClick={() => pick(null)}>Все <span className="count">{COUNTS.mods}</span></button>
            {GROUPS.map((x) => (
              <button key={x.id} type="button" className="chip" aria-pressed={group === x.id} onClick={() => pick(group === x.id ? null : x.id)} style={{ '--c': GROUP_COLORS[x.id] }}>
                <span className="swatch" aria-hidden="true" />{x.chip} <span className="count">{GROUP_COUNTS[x.id] || 0}</span>
              </button>
            ))}
          </div>
          <p className="list-status" role="status" aria-live="polite">
            {list.length ? `Показано: ${list.length}` : ''}
            {(group || q) ? <button type="button" className="btn btn-frost btn-sm" onClick={reset}>Сбросить фильтры</button> : null}
          </p>
          {list.length ? (
            <>
            <ul className="mod-grid">
              {(all || group || q ? list : list.slice(0, PAGE)).map((m) => (
                <li key={m.slug} className="mod" style={{ '--c': GROUP_COLORS[m.group] }} title={GROUP_MAP[m.group].chip}>
                  <span className="mod-name">{m.name}</span>
                  <span className="mod-desc">{m.desc}</span>
                </li>
              ))}
            </ul>
            {!all && !group && !q && list.length > PAGE ? (
              <div className="more-row">
                <button type="button" className="btn btn-frost" onClick={() => setAll(true)}>Показать все {list.length}</button>
              </div>
            ) : null}
            </>
          ) : (
            <div className="empty panel">
              <img className="pix" src="/assets/winter/scan/idle.png" alt="" width="64" height="64" />
              <div>
                <p className="h-card">Ничего не нашлось</p>
                <p className="body-text">Попробуйте другое слово: «поезд», «кухня», «магия» или название мода латиницей. Возможно, мод в другой ветке.</p>
                <div className="btn-row" style={{ marginTop: 16 }}>
                  <button type="button" className="btn btn-brass btn-sm" onClick={reset}>Показать все моды</button>
                  <button type="button" className="btn btn-frost btn-sm" onClick={() => { setGroup('lib'); sync('lib', q) }}>Искать в библиотеках</button>
                </div>
              </div>
            </div>
          )}
          <p className="list-note muted">В сборке {COUNTS.files} файлов, из них {COUNTS.libs} технических библиотек. Состав ещё может немного поменяться до старта сезона.</p>
        </div>
      </section>

    </>
  )
}
