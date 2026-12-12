// Endereço público do site, usado em canonical, hreflang, Open Graph e sitemap.
// Para um domínio próprio, defina VITE_SITE_URL (ex.: https://www.shiftcore.com.br) no build.
export const SITE_URL = (import.meta.env?.VITE_SITE_URL || (typeof process !== 'undefined' ? process.env.VITE_SITE_URL : '') || 'https://grupo-shiftcore.vercel.app').replace(/\/$/, '')

export const SUPPORTED_LANGS = ['pt', 'en', 'es']

// Caminhos indexáveis (sem prefixo de idioma).
export const STATIC_PATHS = ['/', '/solucoes', '/jogos', '/blog', '/contato']

export function localizedPath(lang, path) {
  if (lang === 'pt') {
    return path
  }

  return path === '/' ? `/${lang}` : `/${lang}${path}`
}
