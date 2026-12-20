import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { initGlobal, scanReveal } from '../lib/global'
import '../assets/css/base.css'
import '../assets/css/ui.css'
import '../assets/css/home.css'
import '../assets/css/pages.css'

// Общая рамка: ссылка «К содержанию», шапка, страница, подвал.
// Вход страницы только при переходах внутри сайта, первая загрузка рисуется сразу.
export default function App({ Component, pageProps }) {
  const router = useRouter()
  const overHero = router.pathname === '/'
  const [navigated, setNavigated] = useState(false)

  useEffect(() => initGlobal(), [])

  useEffect(() => {
    const t = setTimeout(scanReveal, 30)
    return () => clearTimeout(t)
  }, [router.pathname])

  useEffect(() => {
    const done = (url, { shallow } = {}) => { if (!shallow) setNavigated(true) }
    router.events.on('routeChangeComplete', done)
    return () => router.events.off('routeChangeComplete', done)
  }, [router.events])

  return (
    <>
      <a className="skip-link" href="#main">К содержанию</a>
      <SiteHeader overHero={overHero} />
      <main id="main" tabIndex={-1} className={navigated ? 'page-enter' : undefined} key={router.pathname}>
        <Component {...pageProps} />
      </main>
      <SiteFooter />
    </>
  )
}
