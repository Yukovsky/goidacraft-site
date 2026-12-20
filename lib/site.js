// Факты и ссылки сайта в одном месте. Ссылки взяты из действующего проекта (site/README.md, прежние страницы).
// Ничего не выдумываем: пока сборка и лаунчер зимнего сезона не выпущены, ссылок на скачивание нет.

export const SITE_URL = 'https://goidacraft.online'
export const OG_IMAGE = `${SITE_URL}/assets/winter/og-valley.jpg`

export const LINKS = {
  channel: 'https://t.me/goidacraft',
  chat: 'https://t.me/+W-nS71bNZqA4OThi',
  discord: 'https://discord.gg/prJwFwy5ns',
  youtube: 'https://www.youtube.com/@goidacraft.online',
  tiktok: 'https://www.tiktok.com/@goidacraft.online',
  boosty: 'https://boosty.to/goidacraft',
  // Папка, куда modpack-uploader выкладывает .zip и .mrpack. Сейчас там архивы закрытого теста.
  drive: 'https://drive.google.com/drive/u/1/folders/1YL2rmhQ25l3TBhtMInGarqKM6UomWXdy',
  newspaperCdn: 'https://cdn.jsdelivr.net/gh/Yukovsky/goidacraft-newspaper@main',
}

export const ADDRESSES = [
  { host: 'ru.goidacraft.online', region: 'СНГ', label: 'Россия и СНГ', note: 'Для игроков из России и СНГ, или если европейский адрес не пускает.' },
  { host: 'eu.goidacraft.online', region: 'ЕС', label: 'Европа', note: 'Для игроков из стран ЕС, или если не получается зайти через российский.' },
]

// Переключатели выпуска. Поставить true и заполнить адрес только после реальной публикации.
export const RELEASE = {
  winterBuildPublished: true,
  launcherPublished: false,
  newspaperPublished: false,
  launcherUrl: null, // например, ссылка на установщик GoidaCraftLauncher-setup.exe из релизов PLauncher
  driveUrl: LINKS.drive,
  zipUrl: null,
  mrpackUrl: null,
}

// Ролики на YouTube-канале сервера.
// Первым идёт самый свежий ролик зимнего сезона «Мёртвый снег».
export const TRAILERS = [
  { id: 'OuCg4uoRi9A', label: 'Новый сезон', title: 'Новый сезон Гойдакрафт: Мёртвый снег' },
  { id: 'm-LuxY-4JQg', label: 'Прошлый сезон', title: 'Новый сезон Гойдакрафт: Тихо, не спеша 2' },
  { id: 'QRf8RbgK350', label: 'Старый сезон', title: 'Трейлер старого сезона Гойдакрафт' },
]

// Сверено с builds/goida-2026-12-10-pre-final (ZIP: 204 файла JAR в mods/, вместе с библиотеками)
// и манифестом .mrpack по брифу. До релиза состав и загрузчик могут поменяться.
export const BUILD = {
  minecraft: '1.21.1',
  loader: 'NeoForge 21.1.267',
  preFinalDate: '20 декабря 2026',
  zbtLoader: 'NeoForge 21.1.248',
}

export const NAV = [
  { href: '/', label: 'Главная' },
  { href: '/mods/', label: 'Моды' },
  { href: '/connect/', label: 'Подключение' },
  { href: '/donors/', label: 'Доноры' },
  { href: '/newspaper/', label: 'Газета' },
]
