'use client'

import { Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { commitTypeEnum } from '@/lib/schemas/commit-form-schema'
import { cn } from '@/lib/utils'

const WHY_KEYS = ['version', 'changelog', 'history', 'review'] as const
const EXAMPLE_KEYS = ['feat', 'fix', 'docs', 'style', 'refactor', 'test', 'chore'] as const

const codeBlock = 'rounded-md bg-neutral-100 dark:bg-neutral-900 font-mono text-xs leading-5'

function Panel({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
	return (
		<section
			className={cn(
				'rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/40 p-3',
				className
			)}
		>
			<h2 className="mb-2 text-sm font-semibold">{title}</h2>
			{children}
		</section>
	)
}

/** Geniş ekranda kaydırmadan tek bakışta okunacak şekilde üç sütuna yayılır. */
export function GuideContent() {
	const t = useTranslations('guide')

	return (
		<div className="grid gap-3 lg:h-full lg:grid-cols-[1fr_1fr_1.25fr]">
			<div className="flex flex-col gap-3">
				<Panel title={t('whatTitle')}>
					<p className="text-[13px] leading-5 text-muted-foreground">{t('whatText')}</p>
				</Panel>

				<Panel title={t('whyTitle')}>
					<ul className="space-y-1.5 text-[13px] leading-5">
						{WHY_KEYS.map((key) => (
							<li key={key} className="flex items-start gap-2">
								<Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
								{t(`why.${key}`)}
							</li>
						))}
					</ul>
				</Panel>

				<Panel title={t('structureTitle')} className="lg:flex-1">
					<pre className={cn(codeBlock, 'whitespace-pre-wrap break-words p-3')}>
						<code>{`<type>[scope][!]: <description>

[optional body]

[optional footer(s)]`}</code>
					</pre>
				</Panel>
			</div>

			<Panel title={t('typesTitle')}>
				<ul className="space-y-1.5 text-[13px] leading-5">
					{commitTypeEnum.options.map((type) => (
						<li key={type} className="grid grid-cols-[4.5rem_1fr] gap-2">
							<code className="font-mono font-semibold">{type}</code>
							<span className="text-muted-foreground">{t(`types.${type}`)}</span>
						</li>
					))}
				</ul>
			</Panel>

			<div className="flex flex-col gap-3">
				<Panel title={t('breakingTitle')}>
					<p className="mb-2 text-[13px] leading-5 text-muted-foreground">{t('breakingText')}</p>
					<pre className={cn(codeBlock, 'whitespace-pre-wrap break-words p-3')}>
						<code>{`feat(api)!: drop v1 endpoints

BREAKING CHANGE: v1 endpoints are removed`}</code>
					</pre>
				</Panel>

				<Panel title={t('examplesTitle')} className="lg:flex-1">
					<ul className="space-y-1">
						{EXAMPLE_KEYS.map((key) => (
							<li key={key}>
								<code className={cn(codeBlock, 'block px-2 py-1')}>{t(`examples.${key}`)}</code>
							</li>
						))}
					</ul>
				</Panel>
			</div>
		</div>
	)
}
