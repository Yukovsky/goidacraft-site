import Link from 'next/link'
import Seo from '../components/Seo'
import SnowField from '../components/SnowField'
import Gear from '../components/Gear'
import { NAV } from '../lib/site'

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Гойдакрафт: путь замело" description="Такого адреса нет. Основные разделы сайта Гойдакрафт доступны по ссылкам." path="/404/" noindex />
      <section className="nf" aria-labelledby="nf-title">
        <SnowField density={1.4} className="snowfield" />
        <Gear size={260} kind="large" k={0.5} dur={50} dim style={{ right: '-80px', bottom: '-90px' }} />
        <div className="wrap nf-inner">
          <p className="nf-code" aria-hidden="true">404</p>
          <img className="nf-ship" src="/assets/goida/ship-classic.webp" alt="" width="900" height="608" aria-hidden="true" />
          <h1 id="nf-title" className="h-page">Этот путь <em>замело</em></h1>
          <p className="lead">Поезд не нашёл такой станции. Основные маршруты расчищены:</p>
          <ul className="nf-links">
            {NAV.map((n, i) => (
              <li key={n.href}>
                <Link href={n.href} className={`btn ${i === 0 ? 'btn-brass' : 'btn-frost'}`}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
