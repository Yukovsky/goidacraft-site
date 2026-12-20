import { GROUP_MAP } from '../data/mods'

// Карта сборки: в центре Create, вокруг ветки. Сплошные линии: ветки, построенные на Create.
// Пунктир: отдельные ветки и моды-мостики между ними (подписаны названиями модов из сборки).
// Под картой отдельной полкой лежит фундамент: интерфейс, графика, оптимизация, служебные моды и библиотеки.
export const GROUP_COLORS = {
  mech: '#e3a94d', sky: '#5fc4f0', magic: '#a98bff', vampire: '#ff5468', life: '#ff9a4a',
  world: '#6ff0c8', ore: '#cfe0ff', quests: '#f2d36b', ui: '#8e9bff', av: '#ff8fd0', perf: '#7ee08a', service: '#b6bedf', lib: '#8a93bd',
}

// координаты в системе 1000 × 560; узлы разнесены так, чтобы карточки и подписи мостиков не касались друг друга
const W = 1000
const H = 560
const NODES = [
  { id: 'mech', x: 500, y: 250, hub: true, icon: 'precision_mechanism' },
  { id: 'sky', x: 170, y: 84, icon: 'goggles' },
  { id: 'quests', x: 830, y: 84, icon: 'brass_hand' },
  { id: 'world', x: 900, y: 270, icon: 'apple_pie_slice', edge: 'right' },
  { id: 'ore', x: 900, y: 400, icon: 'amethyst_dust', edge: 'right' },
  { id: 'magic', x: 120, y: 340, icon: 'staff-oak', edge: 'left' },
  { id: 'vampire', x: 270, y: 492, icon: 'vampire_fang' },
  { id: 'life', x: 690, y: 492, icon: 'hot_cocoa' },
]
const EDGES = [
  { a: 'mech', b: 'sky', kind: 'core', label: 'Aeronautics и Steam ’n’ Rails', t: 0.52 },
  { a: 'mech', b: 'quests', kind: 'core' },
  { a: 'mech', b: 'life', kind: 'core', label: 'Central Kitchen и Winery', t: 0.5 },
  { a: 'mech', b: 'magic', kind: 'bridge', label: 'Create Thaumaturgy', t: 0.5 },
  { a: 'mech', b: 'world', kind: 'bridge', label: 'Rustic Structures', t: 0.42 },
  { a: 'magic', b: 'vampire', kind: 'bridge', label: 'Vampire Spells Addon', t: 0.5 },
  { a: 'vampire', b: 'life', kind: 'bridge', label: 'Vampire’s Delight', t: 0.5 },
  { a: 'world', b: 'ore', kind: 'bridge' },
]
const BASE = ['ui', 'av', 'perf', 'service', 'lib']
const pos = Object.fromEntries(NODES.map((n) => [n.id, n]))
const X = (x) => `${(x / W) * 100}%`
const Y = (y) => `${(y / H) * 100}%`
const mods = (n) => {
  const d = n % 10
  const dd = n % 100
  if (d === 1 && dd !== 11) return `${n} мод`
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return `${n} мода`
  return `${n} модов`
}

export default function ModMap({ counts, active, onPick }) {
  const isOn = (id) => active === id
  const related = (e) => active && (e.a === active || e.b === active)
  return (
    <div className="modmap" data-active={active || 'all'} data-reveal="zoom">
      <div className="mm-board">
        <svg className="mm-lines" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="mm-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(130,170,255,.08)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="url(#mm-grid)" />
          {EDGES.map((e) => (
            <path
              key={`${e.a}-${e.b}`}
              d={`M${pos[e.a].x} ${pos[e.a].y} L${pos[e.b].x} ${pos[e.b].y}`}
              className={`mm-edge mm-${e.kind}${related(e) ? ' is-hot' : ''}`}
              style={{ '--c': GROUP_COLORS[e.b] }}
            />
          ))}
        </svg>
        {EDGES.filter((e) => e.label).map((e) => {
          const a = pos[e.a]
          const b = pos[e.b]
          const x = a.x + (b.x - a.x) * e.t
          const y = a.y + (b.y - a.y) * e.t
          return (
            <span key={`l-${e.a}-${e.b}`} className={`mm-label${related(e) ? ' is-hot' : ''}`} style={{ left: X(x), top: Y(y) }}>
              {e.label}
            </span>
          )
        })}
        {NODES.map((n) => {
          const g = GROUP_MAP[n.id]
          return (
            <button
              key={n.id}
              type="button"
              className={`mm-node${n.hub ? ' is-hub' : ''}${isOn(n.id) ? ' is-on' : ''}${n.edge ? ` at-${n.edge}` : ''}`}
              style={{ left: X(n.x), top: Y(n.y), '--c': GROUP_COLORS[n.id] }}
              aria-pressed={isOn(n.id)}
              onClick={() => onPick(isOn(n.id) ? null : n.id)}
            >
              {n.hub ? <img className="mm-gear" src="/assets/img/gear-large.png" alt="" width="120" height="120" /> : null}
              <span className="mm-slot"><img className="pix" src={`/assets/winter/items/${n.icon}.png`} alt="" width="16" height="16" /></span>
              <span className="mm-text">
                <span className="mm-title">{n.hub ? 'Create и механизмы' : g.chip}</span>
                <span className="mm-count">{mods(counts[n.id] || 0)}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="mm-foot">
        <ul className="mm-legend" aria-hidden="true">
          <li><i className="lg-core" />построено на Create</li>
          <li><i className="lg-bridge" />мод-мостик между ветками</li>
        </ul>
        <div className="mm-base">
          <p className="mm-base-title">Фундамент сборки</p>
          <div className="mm-base-row">
            {BASE.map((id) => (
              <button
                key={id}
                type="button"
                className={`mm-plate${isOn(id) ? ' is-on' : ''}`}
                style={{ '--c': GROUP_COLORS[id] }}
                aria-pressed={isOn(id)}
                onClick={() => onPick(isOn(id) ? null : id)}
              >
                <span>{GROUP_MAP[id].chip}</span>
                <span className="mm-count">{counts[id] || 0}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
