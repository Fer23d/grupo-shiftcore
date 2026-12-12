import { posts } from './blog.js'
import { SITE_URL, SUPPORTED_LANGS, localizedPath } from './site.js'

const OG_LOCALE = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' }

const ROUTE_META = {
  '/': {
    pt: ['Grupo Shiftcore | Software próprio para engenharia, gestão e jogos', 'O Grupo Shiftcore cria software próprio: VetorCAD, Apontamento de Horas, Bolso, Futebol Analytics e os jogos Metro Crime VI e LastOffice.'],
    en: ['Grupo Shiftcore | Proprietary software for engineering, management and games', 'Grupo Shiftcore builds its own software: VetorCAD, Apontamento de Horas, Bolso, Futebol Analytics and the games Metro Crime VI and LastOffice.'],
    es: ['Grupo Shiftcore | Software propio para ingeniería, gestión y juegos', 'Grupo Shiftcore crea software propio: VetorCAD, Apontamento de Horas, Bolso, Futebol Analytics y los juegos Metro Crime VI y LastOffice.'],
  },
  '/solucoes': {
    pt: ['Soluções | Grupo Shiftcore', 'VetorCAD, Apontamento de Horas, Bolso e Futebol Analytics: software próprio para engenharia, gestão, finanças e esportes.'],
    en: ['Solutions | Grupo Shiftcore', 'VetorCAD, Apontamento de Horas, Bolso and Futebol Analytics: proprietary software for engineering, management, finance and sports.'],
    es: ['Soluciones | Grupo Shiftcore', 'VetorCAD, Apontamento de Horas, Bolso y Futebol Analytics: software propio para ingeniería, gestión, finanzas y deportes.'],
  },
  '/jogos': {
    pt: ['Jogos | Grupo Shiftcore', 'Metro Crime VI e LastOffice: jogos autorais da Shiftcore que rodam direto no navegador e no celular.'],
    en: ['Games | Grupo Shiftcore', 'Metro Crime VI and LastOffice: original Shiftcore games that run right in the browser and on your phone.'],
    es: ['Juegos | Grupo Shiftcore', 'Metro Crime VI y LastOffice: juegos propios de Shiftcore que funcionan directo en el navegador y en el celular.'],
  },
  '/blog': {
    pt: ['Blog | Grupo Shiftcore', 'Bastidores e aprendizados da engenharia da Shiftcore: como funcionam o VetorCAD, o Metro Crime VI e as decisões técnicas por trás deles.'],
    en: ['Blog | Grupo Shiftcore', 'Behind the scenes and lessons from Shiftcore engineering: how VetorCAD and Metro Crime VI work and the technical decisions behind them.'],
    es: ['Blog | Grupo Shiftcore', 'Bastidores y aprendizajes de la ingeniería de Shiftcore: cómo funcionan VetorCAD y Metro Crime VI y las decisiones técnicas detrás de ellos.'],
  },
  '/contato': {
    pt: ['Contato | Grupo Shiftcore', 'Fale com o Grupo Shiftcore sobre tecnologia, parcerias, produtos digitais e novas oportunidades.'],
    en: ['Contact | Grupo Shiftcore', 'Get in touch with Grupo Shiftcore about technology, partnerships, digital products and new opportunities.'],
    es: ['Contacto | Grupo Shiftcore', 'Ponte en contacto con Grupo Shiftcore sobre tecnología, alianzas, productos digitales y nuevas oportunidades.'],
  },
}

export function findPost(path) {
  const match = path.match(/^\/blog\/([^/]+)$/)
  return match ? posts.find((post) => post.slug === match[1]) : undefined
}

function setMeta(selector, attr, value, create) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement(create.tag)
    Object.entries(create.attrs).forEach(([key, val]) => element.setAttribute(key, val))
    document.head.appendChild(element)
  }
  element.setAttribute(attr, value)
}

function metaByName(name, content) {
  setMeta(`meta[name="${name}"]`, 'content', content, { tag: 'meta', attrs: { name } })
}

function metaByProperty(property, content) {
  setMeta(`meta[property="${property}"]`, 'content', content, { tag: 'meta', attrs: { property } })
}

export function applySeo({ lang, path, legalTitle }) {
  const post = findPost(path)
  let title
  let description

  if (post) {
    title = `${post[lang].title} | Grupo Shiftcore`
    description = post[lang].excerpt
  } else if (ROUTE_META[path]) {
    ;[title, description] = ROUTE_META[path][lang]
  } else {
    title = `${legalTitle || 'Grupo Shiftcore'} | Grupo Shiftcore`
    description = ROUTE_META['/'][lang][1]
  }

  const url = `${SITE_URL}${localizedPath(lang, path)}`
  const image = `${SITE_URL}/og-image.png`

  document.title = title
  metaByName('description', description)
  setMeta('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } })

  // Alternativas de idioma (hreflang)
  document.head.querySelectorAll('link[data-alt-lang]').forEach((node) => node.remove())
  const alternates = [...SUPPORTED_LANGS.map((code) => [code === 'pt' ? 'pt-BR' : code, code]), ['x-default', 'pt']]
  alternates.forEach(([hreflang, code]) => {
    const link = document.createElement('link')
    link.setAttribute('rel', 'alternate')
    link.setAttribute('hreflang', hreflang)
    link.setAttribute('href', `${SITE_URL}${localizedPath(code, path)}`)
    link.setAttribute('data-alt-lang', '')
    document.head.appendChild(link)
  })

  metaByProperty('og:type', post ? 'article' : 'website')
  metaByProperty('og:site_name', 'Grupo Shiftcore')
  metaByProperty('og:title', title)
  metaByProperty('og:description', description)
  metaByProperty('og:url', url)
  metaByProperty('og:image', image)
  metaByProperty('og:locale', OG_LOCALE[lang])
  metaByName('twitter:card', 'summary_large_image')
  metaByName('twitter:title', title)
  metaByName('twitter:description', description)
  metaByName('twitter:image', image)

  // Dados estruturados do artigo
  document.head.querySelectorAll('script[data-ld="post"]').forEach((node) => node.remove())
  if (post) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-ld', 'post')
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post[lang].title,
      description: post[lang].excerpt,
      datePublished: post.date,
      inLanguage: lang,
      image,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Grupo Shiftcore' },
      publisher: { '@type': 'Organization', name: 'Grupo Shiftcore' },
    })
    document.head.appendChild(script)
  }
}
