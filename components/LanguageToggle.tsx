'use client'

import { Languages } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/components/LocaleProvider'

export function LanguageToggle() {
	const { locale, setLocale } = useLocale()
	const t = useTranslations('common')

	return (
		<Button
			variant="ghost"
			size="sm"
			className="gap-1.5 font-medium"
			aria-label={t('switchLanguage')}
			title={t('switchLanguage')}
			onClick={() => setLocale(locale === 'tr' ? 'en' : 'tr')}
		>
			<Languages className="h-4 w-4" />
			{t('otherLocale')}
		</Button>
	)
}
