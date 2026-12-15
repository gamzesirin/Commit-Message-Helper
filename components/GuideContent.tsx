'use client'

import { useTranslations } from 'next-intl'
import { commitTypeEnum } from '@/lib/schemas/commit-form-schema'

const WHY_KEYS = ['version', 'changelog', 'history', 'review'] as const
const EXAMPLE_KEYS = ['feat', 'fix', 'docs', 'style', 'refactor', 'test', 'chore'] as const

export function GuideContent() {
	const t = useTranslations('guide')

	return (
		<div className="prose dark:prose-invert max-w-none">
			<h2 className="text-2xl font-bold mb-4">{t('whatTitle')}</h2>
			<p className="text-sm leading-relaxed mb-4">{t('whatText')}</p>

			<h2 className="text-2xl font-bold mt-8 mb-2">{t('whyTitle')}</h2>
			<ul className="list-disc pl-4 space-y-1 mb-8 text-sm">
				{WHY_KEYS.map((key) => (
					<li key={key}>{t(`why.${key}`)}</li>
				))}
			</ul>

			<h2 className="text-2xl font-bold mt-8 mb-4">{t('structureTitle')}</h2>
			<pre className="bg-slate-100 dark:bg-gray-900 p-3 rounded-md text-sm mb-4">
				<code>{`<type>[optional scope][!]: <description>

[optional body]

[optional footer(s)]`}</code>
			</pre>

			<h3 className="text-lg font-semibold mt-4 mb-2">{t('typesTitle')}</h3>
			<ul className="list-disc list-inside space-y-2 text-sm">
				{commitTypeEnum.options.map((type) => (
					<li key={type}>
						<strong>{type}:</strong> {t(`types.${type}`)}
					</li>
				))}
			</ul>

			<h3 className="text-lg font-semibold mt-4 mb-2">{t('breakingTitle')}</h3>
			<p className="text-sm leading-relaxed mb-2">{t('breakingText')}</p>
			<pre className="bg-slate-100 dark:bg-gray-900 p-3 rounded-md text-sm mb-4">
				<code>{`feat(api)!: drop v1 endpoints

BREAKING CHANGE: v1 endpoints are removed, use v2`}</code>
			</pre>

			<h3 className="text-lg font-semibold mt-4 mb-2">{t('examplesTitle')}</h3>
			<div className="space-y-2 text-sm">
				{EXAMPLE_KEYS.map((key) => (
					<div key={key} className="p-2 rounded bg-slate-100 dark:bg-gray-900">
						<p className="mb-1">
							<strong>{key}:</strong> {t(`examples.${key}.note`)}
						</p>
						<code className="text-xs">{t(`examples.${key}.code`)}</code>
					</div>
				))}
			</div>
		</div>
	)
}
