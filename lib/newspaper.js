import { LINKS } from './site'

// Архив газеты лежит в репозитории Yukovsky/goidacraft-newspaper и раздаётся через jsDelivr (как на действующем сайте).
// manifest.json: { issues: { "<номер>": { date, title } } }, файлы: issues/issue-<номер>.pdf.

const CDN = LINKS.newspaperCdn
export const ISSUES_FOLDER = `${CDN}/issues/`
let cache = null

export function issueSrc(num) {
  return `${CDN}/issues/issue-${num}.pdf`
}

// Дата из манифеста показывается читаемо: ISO и ДД.ММ.ГГГГ превращаются в «12 декабря 2026», остальное как есть.
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
export function readableDate(raw) {
  if (!raw) return ''
  const s = String(raw).trim()
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (m) return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1] || ''} ${m[1]}`.trim()
  m = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/)
  if (m) return `${Number(m[1])} ${MONTHS[Number(m[2]) - 1] || ''} ${m[3]}`.trim()
  return s
}

export async function loadIssues({ force = false } = {}) {
  if (cache && !force) return cache
  const r = await fetch(`${CDN}/manifest.json`, { cache: force ? 'reload' : 'default' })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  const data = await r.json()
  const entries = Object.entries((data && data.issues) || {})
  const list = entries
    .map(([n, info]) => ({
      num: Number(n),
      date: info && info.date ? String(info.date) : '',
      title: info && info.title ? String(info.title) : '',
      src: issueSrc(n),
    }))
    .filter((i) => Number.isFinite(i.num))
    .sort((a, b) => a.num - b.num)
  cache = list
  return list
}
