import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dictionary as baseDictionary, languages } from './translations.js'
import { legalDictionary } from './legalDictionary.js'
import { nerdDictionary } from './nerd.js'

const dictionary = { ...baseDictionary, ...legalDictionary, ...nerdDictionary }

const STORAGE_KEY = 'shiftcore-lang'

const LANGUAGE_INDEX = { pt: -1, en: 0, es: 1 }

// Chaves de objetos de dados que nunca devem ser traduzidas.
const SKIP_KEYS = new Set(['id', 'href', 'image', 'accent', 'anchor', 'url', 'initials', 'ids', 'key', 'video', 'poster'])

// Separa o prefixo de idioma da rota: /en/solucoes -> { prefix: 'en', path: '/solucoes' }.
export function splitPath(pathname = window.location.pathname) {
  const match = pathname.match(/^\/(en|es)(\/.*)?$/)
  const prefix = match ? match[1] : null
  const rest = match ? match[2] || '/' : pathname
  return { prefix, path: rest.replace(/\/$/, '') || '/' }
}

function detectLanguage() {
  const { prefix } = splitPath()
  if (prefix) {
    return prefix
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && LANGUAGE_INDEX[stored] !== undefined) {
      return stored
    }
  } catch {
    // localStorage indisponível: segue para a detecção do navegador.
  }

  const browser = (navigator.language || 'pt').slice(0, 2).toLowerCase()
  return LANGUAGE_INDEX[browser] !== undefined ? browser : 'pt'
}

function translate(lang, text) {
  const index = LANGUAGE_INDEX[lang]
  if (index === undefined || index < 0 || typeof text !== 'string') {
    return text
  }

  const entry = dictionary[text]
  if (!entry) {
    if (import.meta.env.DEV && text.trim() && /[a-zA-ZÀ-ú]{3}/.test(text)) {
      window.__missingTranslations = window.__missingTranslations || new Set()
      window.__missingTranslations.add(text)
    }
    return text
  }

  return entry[index] || text
}

function translateDeep(lang, value, key) {
  if (typeof value === 'string') {
    return key && SKIP_KEYS.has(key) ? value : translate(lang, value)
  }

  if (Array.isArray(value)) {
    return value.map((item) => translateDeep(lang, item, key))
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([entryKey, entryValue]) => [entryKey, translateDeep(lang, entryValue, entryKey)]),
    )
  }

  return value
}

const LanguageContext = createContext({
  lang: 'pt',
  setLang: () => {},
  t: (text) => text,
  tr: (value) => value,
})

export function LanguageProvider({ children }) {
  const [lang] = useState(detectLanguage)

  useEffect(() => {
    const current = languages.find((language) => language.code === lang) || languages[0]
    document.documentElement.lang = current.htmlLang
  }, [lang])

  const setLang = useCallback((code) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // Sem persistência: a escolha vale só nesta sessão.
    }

    // Cada idioma tem a sua URL (/en/..., /es/...), o que permite indexar e compartilhar por idioma.
    const { path } = splitPath()
    const suffix = `${window.location.search}${window.location.hash}`
    const target = code === 'pt' ? path : `/${code}${path === '/' ? '' : path}`
    window.location.assign(`${target || '/'}${suffix}`)
  }, [])

  // Links internos mantêm o prefixo do idioma atual.
  useEffect(() => {
    if (lang === 'pt') {
      return undefined
    }

    function keepLanguage(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
        return
      }

      const anchor = event.target.closest?.('a[href]')
      const href = anchor?.getAttribute('href')
      if (!anchor || !href || !href.startsWith('/') || href.startsWith('//') || anchor.target === '_blank') {
        return
      }

      if (/^\/(en|es)(\/|#|\?|$)/.test(href) || /\.[a-z0-9]+(#|\?|$)/i.test(href)) {
        return
      }

      event.preventDefault()
      window.location.assign(`/${lang}${href === '/' ? '' : href}`)
    }

    document.addEventListener('click', keepLanguage)
    return () => document.removeEventListener('click', keepLanguage)
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (text) => translate(lang, text),
      tr: (data) => translateDeep(lang, data),
    }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  return useContext(LanguageContext)
}
