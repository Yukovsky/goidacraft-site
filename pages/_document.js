import { Html, Head, Main, NextScript } from 'next/document'

const GA_ID = 'G-K8GLPESX1J'

// Состояние эффектов ставится до первой отрисовки: системное уменьшение движения или выбор посетителя.
// Появление блоков включается до первой отрисовки; если скрипты сайта не поднялись за 4 с, всё показывается как есть.
const EFFECTS_BOOT = "(function(){try{var d=document.documentElement;var r=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);var u=null;try{u=localStorage.getItem('goida:effects')}catch(e){}var on=!(r||u==='off');d.setAttribute('data-effects',on?'on':'off');d.setAttribute('data-motion',r?'reduce':'full');if(on){d.setAttribute('data-reveal','ready');setTimeout(function(){if(!window.__goidaReveal)d.removeAttribute('data-reveal')},4000)}}catch(e){}})();"

export default function Document() {
  return (
    <Html lang="ru" data-effects="off">
      <Head>
        <meta charSet="utf-8" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#0a0f2e" />
        <meta name="msapplication-TileColor" content="#0a0f2e" />
        <meta property="og:site_name" content="Гойдакрафт" />
        <meta property="og:locale" content="ru_RU" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" type="image/png" href="/assets/img/goidalogo.png" />
        <link rel="apple-touch-icon" href="/assets/img/goidalogo.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preload" href="/fonts/goida-title.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Montserrat-var.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: EFFECTS_BOOT }} />
        <noscript><style>{'[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}'}</style></noscript>
        {/* Google Analytics, как на действующем сайте */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
