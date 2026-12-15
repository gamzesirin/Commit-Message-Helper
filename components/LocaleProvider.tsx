'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import tr from '@/messages/tr.json'
import en from '@/messages/en.json'

export type Locale = 'tr' | 'en'

const messages = { tr, en }
const STORAGE_KEY = 'locale'
const DEFAULT_LOCALE: Locale = 'tr'

const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({
	locale: DEFAULT_LOCALE,
	setLocale: () => {}
})

export const useLocale = () => useContext(LocaleContext)

function detectLocale(): Locale {
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY)
		if (stored === 'tr' || stored === 'en') return stored
	} catch {
		// localStorage kapalı olabilir; tarayıcı diline düş
	}
	return window.navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
	// Sunucu çıktısı her zaman varsayılan dildedir; gerçek tercih tarayıcıda okunur.
	const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)

	useEffect(() => {
		setLocaleState(detectLocale())
	}, [])

	useEffect(() => {
		document.documentElement.lang = locale
	}, [locale])

	const setLocale = useCallback((next: Locale) => {
		setLocaleState(next)
		try {
			window.localStorage.setItem(STORAGE_KEY, next)
		} catch {
			// tercih yalnızca bu oturumda geçerli olur
		}
	}, [])

	return (
		<LocaleContext.Provider value={{ locale, setLocale }}>
			{/* Başlık burada çizilir (React <title>'ı <head>'e taşır); document.title'ı elle yazınca yenilemede Türkçeye dönüyordu */}
			<title>{messages[locale].meta.title}</title>
			<NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone="UTC">
				{children}
			</NextIntlClientProvider>
		</LocaleContext.Provider>
	)
}
