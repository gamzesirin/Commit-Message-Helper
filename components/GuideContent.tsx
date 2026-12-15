'use client'

import { useTranslations } from 'next-intl'
import { commitTypeEnum } from '@/lib/schemas/commit-form-schema'

const EXAMPLE_KEYS = ['feat', 'fix', 'docs', 'refactor'] as const

const codeBlock = 'rounded-md bg-neutral-100 dark:bg-neutral-900 font-mono text-xs leading-5'

function Section({ title, className = '', children }: { title: string; className?: string; children: React.ReactNode }) {
	return (
		<section className={`space-y-2 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800 ${className}`}>
			{/* uppercase yok: Türkçe sayfada "Commit" kelimesi "COMMİT" olurdu */}
			<h2 className="text-sm font-semibold">{title}</h2>
			{children}
		</section>
	)
}

/** Solda "nedir, nasıl yazılır", sağda "hangi tür, nasıl görünür". Geniş ekranda kaydırmadan sığar. */
export function GuideContent() {
	const t = useTranslations('guide')

	return (
		<div className="grid gap-4 lg:h-full lg:grid-cols-2">
			<div className="flex flex-col gap-4">
				<Section title={t('whatTitle')}>
					<p className="text-sm leading-6">{t('whatText')}</p>
				</Section>

				<Section title={t('structureTitle')}>
					<pre className={`${codeBlock} whitespace-pre-wrap break-words p-3`}>
						<code>{`<type>[scope][!]: <description>

[optional body]

[optional footer(s)]`}</code>
					</pre>
				</Section>

				<Section title={t('breakingTitle')} className="lg:flex-1">
					<p className="text-sm leading-6">{t('breakingText')}</p>
					<pre className={`${codeBlock} whitespace-pre-wrap break-words p-3`}>
						<code>{`feat(api)!: drop v1 endpoints

BREAKING CHANGE: v1 endpoints are removed`}</code>
					</pre>
				</Section>
			</div>

			<div className="flex flex-col gap-4">
				<Section title={t('typesTitle')}>
					<ul className="space-y-1.5 text-sm leading-5">
						{commitTypeEnum.options.map((type) => (
							<li key={type} className="grid grid-cols-[5rem_1fr] gap-3">
								<code className="font-mono font-semibold">{type}</code>
								<span className="text-muted-foreground">{t(`types.${type}`)}</span>
							</li>
						))}
					</ul>
				</Section>

				<Section title={t('examplesTitle')} className="lg:flex-1">
					<ul className="space-y-1.5">
						{EXAMPLE_KEYS.map((key) => (
							<li key={key}>
								<code className={`${codeBlock} block px-3 py-1.5`}>{t(`examples.${key}`)}</code>
							</li>
						))}
					</ul>
				</Section>
			</div>
		</div>
	)
}
