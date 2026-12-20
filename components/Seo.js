import Head from 'next/head'
import { OG_IMAGE, SITE_URL } from '../lib/site'

// Метаданные страницы: заголовок, описание, канонический адрес со слешем на конце (trailingSlash),
// превью ссылки. Картинка превью: главный зимний кадр.
export default function Seo({ title, description, path = '/', noindex = false, jsonLd = null, image = OG_IMAGE }) {
  const url = `${SITE_URL}${path}`
  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="2688" />
      <meta property="og:image:height" content="1512" />
      <meta property="og:image:alt" content="Дирижабль над заснеженной долиной и освещённой станцией" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {jsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      ) : null}
    </Head>
  )
}
