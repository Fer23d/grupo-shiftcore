import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dictionary, languages } from './translations.js'

const STORAGE_KEY = 'shiftcore-lang'

const LANGUAGE_INDEX = { pt: -1, en: 0, es: 1 }

// Chaves de objetos de dados que nunca devem ser traduzidas.
const SKIP_KEYS = new Set(['id', 'href', 'image', 'accent', 'anchor', 'url', 'initials', 'ids', 'key'])

function detectLanguage() {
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
  const [lang, setLangState] = useState(detectLanguage)

  useEffect(() => {
    const current = languages.find((language) => language.code === lang) || languages[0]
    document.documentElement.lang = current.htmlLang
  }, [lang])

  const setLang = useCallback((code) => {
    setLangState(code)
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // Sem persistência: a escolha vale só nesta sessão.
    }
  }, [])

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
