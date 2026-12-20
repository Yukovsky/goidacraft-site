import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Seo from '../components/Seo'
import { IconArrow, IconDownload, IconExternal, IconRefresh, IconTelegram } from '../components/Icons'
import { ISSUES_FOLDER, loadIssues, readableDate } from '../lib/newspaper'
import { LINKS, RELEASE, SITE_URL } from '../lib/site'

// Газета на тёплом столе редакции. Выбор номера меняет адрес (?issue=N) и попадает в историю,
// поэтому прямая ссылка, перезагрузка и «Назад» работают. Стрелки ← и → листают номера.

export default function NewspaperPage() {
  const router = useRouter()
  const [issues, setIssues] = useState([])
  const [state, setState] = useState('loading')
  const [isIOS, setIsIOS] = useState(false)
  const [dl, setDl] = useState('idle')

  const published = RELEASE.newspaperPublished

  const load = useCallback((force) => {
    if (!published) {
      setState('soon')
      return
    }
    setState('loading')
    loadIssues({ force })
      .then((list) => {
        setIssues(list)
        setState(list.length ? 'ready' : 'empty')
      })
      .catch(() => setState('error'))
  }, [published])

  useEffect(() => { load(false) }, [load])

  useEffect(() => {
    const ua = navigator.userAgent || ''
    const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
    setIsIOS(/iPad|iPhone|iPod/.test(ua) || iPadOS)
  }, [])

  const requested = router.isReady ? Number(router.query.issue) : NaN
  const found = Number.isFinite(requested) ? issues.findIndex((i) => i.num === requested) : -1
  const currentIdx = issues.length ? (found >= 0 ? found : issues.length - 1) : -1
  const issue = currentIdx >= 0 ? issues[currentIdx] : null

  const select = useCallback((num) => {
    setDl('idle')
    router.push({ pathname: router.pathname, query: { issue: num } }, undefined, { shallow: true, scroll: false }).catch(() => {})
  }, [router])

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const tag = (e.target && e.target.tagName) || ''
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return
      if (currentIdx < 0) return
      if (e.key === 'ArrowLeft' && currentIdx > 0) select(issues[currentIdx - 1].num)
      if (e.key === 'ArrowRight' && currentIdx < issues.length - 1) select(issues[currentIdx + 1].num)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentIdx, issues, select])

  async function download() {
    if (!issue || dl === 'busy') return
    setDl('busy')
    try {
      const res = await fetch(issue.src)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Газета-Гойдакрафт-выпуск-${issue.num}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 2000)
      setDl('idle')
    } catch (_) {
      setDl('failed')
    }
  }

  const date = issue ? readableDate(issue.date) : ''

  return (
    <>
      <Seo
        title="Серверная газета Гойдакрафта: свежий выпуск и архив PDF"
        description="Серверная газета Гойдакрафта: свежий выпуск и архив номеров в PDF. Хроники, события и объявления сервера. Читайте онлайн или скачивайте."
        path="/newspaper/"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Серверная газета Гойдакрафт', url: `${SITE_URL}/newspaper/`, inLanguage: 'ru' }}
      />
      <section className="page-hero ph-paper" aria-labelledby="paper-title">
        <div className="ph-lamp" aria-hidden="true" />
        <div className="wrap inner">
          <h1 id="paper-title" className="h-page" data-reveal>Газета</h1>
          <p className="lead" data-reveal style={{ '--d': 1 }}>
            {published
              ? 'Репортажи, интервью и снимки с внутриигровых фотоаппаратов. Свежий номер на столе, архив в папке справа.'
              : 'Репортажи, интервью и снимки с внутриигровых фотоаппаратов. Первый номер нового сезона выйдет после первых событий в долине.'}
          </p>
        </div>
      </section>

      <section className="sec sec-press" aria-label="Выпуски газеты">
        <div className="desk" aria-hidden="true" />
        <div className="wrap press">
          {!published ? (
            <article className="sheet" aria-labelledby="soon-title" style={{ gridColumn: '1 / -1', width: '100%', maxWidth: 740, margin: '0 auto' }}>
              <header className="sheet-head">
                <div className="sheet-line">
                  <span>Сезон «Мёртвый снег»</span>
                  <span>выпуск № 1 готовится</span>
                </div>
                <p className="sheet-mast">Гойдакрафт</p>
                <p className="sheet-sub">Серверная газета</p>
                <div className="sheet-rule" aria-hidden="true" />
                <h2 id="soon-title" className="sheet-title">Новых выпусков пока нет — ждём первых свершений на сервере</h2>
              </header>
              <div style={{ padding: '20px 0 8px', lineHeight: 1.65 }}>
                <p>Новый зимний сезон только начинается, и первая полоса ещё свободна. Стройте станции, запускайте дирижабли, собирайте экспедиции за рудой и творите историю долины — самые громкие события, постройки и интервью попадут в свежий выпуск.</p>
                <p style={{ marginTop: 12 }}>Как только редакция соберёт материал и сверстает первый номер, он появится прямо здесь и в нашем Telegram-канале.</p>
              </div>
              <div className="sheet-actions" style={{ marginTop: 18 }}>
                <Link href="/connect/" className="btn btn-ink"><span>Как подключиться</span><IconArrow className="ic" /></Link>
                <a href={LINKS.channel} target="_blank" rel="noopener noreferrer" className="btn btn-paper"><IconTelegram className="ic" /><span>Следить в канале</span></a>
              </div>
            </article>
          ) : null}

          {published && state === 'loading' ? <p className="press-state" role="status"><span className="spinner" aria-hidden="true" />Достаём выпуски из архива…</p> : null}

          {published && (state === 'error' || state === 'empty') ? (
            <div className="press-state note" role="alert">
              <div>
                <p>{state === 'error' ? 'Архив не загрузился. Проверьте соединение и повторите.' : 'В архиве пока нет выпусков.'}</p>
                <div className="btn-row" style={{ marginTop: 14 }}>
                  <button type="button" className="btn btn-brass btn-sm" onClick={() => load(true)}><IconRefresh className="ic" /><span>Повторить</span></button>
                  <a href={ISSUES_FOLDER} target="_blank" rel="noopener noreferrer" className="btn btn-frost btn-sm"><IconExternal className="ic" /><span>Папка с PDF</span></a>
                </div>
              </div>
            </div>
          ) : null}

          {published && state === 'ready' && issue ? (
            <>
              <article className="sheet" aria-labelledby="issue-title">
                <header className="sheet-head">
                  <div className="sheet-line">
                    <span>Выпуск {issue.num}</span>
                    <span>{date || 'дата не указана'}</span>
                  </div>
                  <p className="sheet-mast">Гойдакрафт</p>
                  <p className="sheet-sub">Серверная газета</p>
                  <div className="sheet-rule" aria-hidden="true" />
                  <h2 id="issue-title" className="sheet-title">{issue.title || `Выпуск ${issue.num}`}</h2>
                </header>
                <div className="viewer">
                  {isIOS ? (
                    <div className="viewer-fallback">
                      <p>Встроенный просмотр PDF на iPhone и iPad недоступен.</p>
                      <p>Откройте выпуск отдельно: Safari покажет его со своим масштабом, его можно сохранить в «Файлы».</p>
                      <a href={issue.src} target="_blank" rel="noopener noreferrer" className="btn btn-ink"><IconExternal className="ic" /><span>Открыть выпуск</span></a>
                    </div>
                  ) : (
                    <iframe key={issue.num} className="viewer-frame" src={issue.src} title={`Выпуск ${issue.num}${date ? `, ${date}` : ''}`} />
                  )}
                </div>
                <p className="viewer-note">Документ не отобразился? <a href={issue.src} target="_blank" rel="noopener noreferrer" className="link-ink">Откройте PDF по прямой ссылке</a>.</p>
                <div className="sheet-actions">
                  <a href={issue.src} target="_blank" rel="noopener noreferrer" className="btn btn-ink"><IconExternal className="ic" /><span>Открыть отдельно</span></a>
                  <button type="button" className="btn btn-ink" onClick={download} aria-busy={dl === 'busy'}><IconDownload className="ic" /><span>{dl === 'busy' ? 'Скачиваем…' : 'Скачать PDF'}</span></button>
                  <span className="sheet-nav">
                    <button type="button" className="btn btn-paper btn-sm" disabled={currentIdx <= 0} onClick={() => select(issues[currentIdx - 1].num)}><IconArrow className="ic flip" /><span>Раньше</span></button>
                    <button type="button" className="btn btn-paper btn-sm" disabled={currentIdx >= issues.length - 1} onClick={() => select(issues[currentIdx + 1].num)}><span>Позже</span><IconArrow className="ic" /></button>
                  </span>
                </div>
                <p className="sheet-msg" role="status" aria-live="polite">{dl === 'failed' ? 'Скачать не получилось. Откройте выпуск отдельно и сохраните его из просмотрщика.' : ''}</p>
              </article>

              <nav className="archive" aria-labelledby="archive-title">
                <h2 id="archive-title" className="archive-title">Архив <span className="count">{issues.length}</span></h2>
                <ol className="archive-list" reversed>
                  {[...issues].reverse().map((it, k) => {
                    const active = issue && it.num === issue.num
                    return (
                      <li key={it.num} style={{ '--r': `${(k % 3) - 1}deg` }}>
                        <a
                          href={`/newspaper/?issue=${it.num}`}
                          className={`clip${active ? ' is-active' : ''}`}
                          aria-current={active ? 'true' : undefined}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                            e.preventDefault()
                            select(it.num)
                          }}
                        >
                          <span className="clip-num">{it.num}</span>
                          <span className="clip-body">
                            <span className="clip-date">{readableDate(it.date) || 'без даты'}</span>
                            {it.title ? <span className="clip-title">{it.title}</span> : null}
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ol>
                <p className="archive-hint">Стрелки ← и → листают номера.</p>
                <a className="archive-channel" href={LINKS.channel} target="_blank" rel="noopener noreferrer">
                  <IconTelegram className="ic" />
                  <span>Новые выпуски выходят в канале</span>
                  <IconArrow className="ic go" />
                </a>
              </nav>
            </>
          ) : null}
        </div>
      </section>
    </>
  )
}
