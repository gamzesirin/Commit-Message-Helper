'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { commitFormSchema, type CommitFormData, commitTypeEnum } from '@/lib/schemas/commit-form-schema'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { CopyButton } from '@/components/CopyButton'
import {
	generateCommitMessage,
	getHeaderLength,
	toGitCommitCommand,
	HEADER_HARD_LIMIT,
	HEADER_SOFT_LIMIT
} from '@/lib/generateCommitMessage'

type TextField = 'scope' | 'description' | 'body' | 'footer' | 'breakingDescription'

export function CommitForm() {
	const t = useTranslations('form')
	const tTypes = useTranslations('guide.types')
	const {
		watch,
		setValue,
		formState: { errors, touchedFields }
	} = useForm<CommitFormData>({
		resolver: zodResolver(commitFormSchema),
		mode: 'onTouched',
		defaultValues: {
			type: undefined,
			scope: '',
			description: '',
			body: '',
			footer: '',
			breaking: false,
			breakingDescription: ''
		},
		reValidateMode: 'onChange'
	})

	const formValues = watch()
	const commitMessage = generateCommitMessage(formValues)
	const headerLength = getHeaderLength(formValues)

	const isRequiredFieldsFilled = Boolean(formValues.type && formValues.scope && formValues.description)

	const headerState =
		headerLength > HEADER_HARD_LIMIT ? 'tooLong' : headerLength > HEADER_SOFT_LIMIT ? 'long' : 'ok'
	const headerColor = {
		ok: 'text-muted-foreground',
		long: 'text-amber-600 dark:text-amber-400',
		tooLong: 'text-red-500'
	}[headerState]
	const headerHint = { ok: '', long: t('headerLong'), tooLong: t('headerTooLong') }[headerState]

	const handleInputChange = (field: TextField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setValue(field, e.target.value, { shouldValidate: true })
	}

	const inputClass = 'bg-white/50 dark:bg-neutral-900/50'
	const sectionTitle = 'text-xs font-medium uppercase tracking-wider text-muted-foreground'
	const errorText = 'text-sm text-red-500'

	return (
		<div className="flex flex-col gap-5 lg:h-full">
			{/* 1. Zorunlu kısım: başlık satırını oluşturan üç alan */}
			<section className="space-y-3">
				<h2 className={sectionTitle}>{t('sectionHeader')}</h2>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr]">
					<div className="space-y-2">
						<Label>{t('type')}</Label>
						<Select
							onValueChange={(value) => setValue('type', value as CommitFormData['type'], { shouldValidate: true })}
						>
							{/* Seçili değerde yalnızca tür adı görünür; açıklama listede kalır */}
							<SelectTrigger
								className={`[&>span>span:nth-child(2)]:hidden ${
									touchedFields.type && !formValues.type ? 'border-red-500' : ''
								}`}
							>
								<SelectValue placeholder={t('typePlaceholder')} />
							</SelectTrigger>
							<SelectContent>
								{commitTypeEnum.options.map((type) => (
									<SelectItem key={type} value={type}>
										<span className="font-mono font-medium">{type}</span>
										<span className="ml-2 text-muted-foreground">{tTypes(type)}</span>
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{touchedFields.type && !formValues.type && <p className={errorText}>{t('errors.typeRequired')}</p>}
					</div>

					<div className="space-y-2">
						<Label htmlFor="scope">{t('scope')}</Label>
						<Input
							id="scope"
							value={formValues.scope || ''}
							onChange={handleInputChange('scope')}
							placeholder={t('scopePlaceholder')}
							className={`${inputClass} ${touchedFields.scope && errors.scope ? 'border-red-500' : ''}`}
						/>
						{touchedFields.scope && errors.scope?.message && (
							<p className={errorText}>{t(`errors.${errors.scope.message}`)}</p>
						)}
					</div>

					<div className="space-y-2 md:col-span-2 lg:col-span-1">
						<Label htmlFor="description">{t('description')}</Label>
						<Input
							id="description"
							value={formValues.description || ''}
							onChange={handleInputChange('description')}
							placeholder={t('descriptionPlaceholder')}
							className={`${inputClass} ${touchedFields.description && errors.description ? 'border-red-500' : ''}`}
						/>
						{touchedFields.description && errors.description?.message && (
							<p className={errorText}>{t(`errors.${errors.description.message}`)}</p>
						)}
					</div>
				</div>
			</section>

			{/* 2. Opsiyonel kısım */}
			<section className="space-y-3">
				<h2 className={sectionTitle}>
					{t('sectionExtras')} <span className="normal-case tracking-normal">({t('optional')})</span>
				</h2>
				<div className="grid gap-4 lg:grid-cols-2">
					<div className="flex flex-col gap-2">
						<Label htmlFor="body">{t('body')}</Label>
						<Textarea
							id="body"
							value={formValues.body || ''}
							onChange={handleInputChange('body')}
							placeholder={t('bodyPlaceholder')}
							rows={3}
							className={`${inputClass} resize-none lg:flex-1`}
						/>
					</div>

					<div className="space-y-3">
						<div className="space-y-2">
							<Label htmlFor="footer">{t('footer')}</Label>
							<Input
								id="footer"
								value={formValues.footer || ''}
								onChange={handleInputChange('footer')}
								placeholder={t('footerPlaceholder')}
								className={inputClass}
							/>
						</div>

						<div className="grid items-center gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr] sm:min-h-9">
							<label className="flex cursor-pointer items-center gap-2 text-sm">
								<input
									type="checkbox"
									checked={Boolean(formValues.breaking)}
									onChange={(e) => setValue('breaking', e.target.checked)}
									className="h-4 w-4 shrink-0 accent-neutral-900 dark:accent-neutral-100"
								/>
								<span className="font-medium">{t('breaking')}</span>
							</label>
							{formValues.breaking ? (
								<Input
									value={formValues.breakingDescription || ''}
									onChange={handleInputChange('breakingDescription')}
									placeholder={t('breakingDescription')}
									aria-label={t('breakingDescription')}
									className={inputClass}
								/>
							) : (
								<span className="text-sm text-muted-foreground">{t('breakingHint')}</span>
							)}
						</div>
					</div>
				</div>
			</section>

			{/* 3. Sonuç: önizleme ve kopyalama tek blokta; kartta kalan yüksekliği doldurur */}
			<section
				className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white/50
				dark:border-neutral-800 dark:bg-neutral-900/50 lg:min-h-0 lg:flex-1"
			>
				<div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-4 py-2 dark:border-neutral-800">
					<div className="flex items-baseline gap-3">
						<h2 className={sectionTitle}>{t('preview')}</h2>
						<span className={`font-mono text-xs tabular-nums ${headerColor}`}>
							{t('headerLength')}: {headerLength}/{headerState === 'ok' ? HEADER_SOFT_LIMIT : HEADER_HARD_LIMIT}
						</span>
					</div>
					<div className="flex flex-wrap gap-2">
						<CopyButton
							text={toGitCommitCommand(commitMessage)}
							label={t('copyCommand')}
							title={t('copyCommandHint')}
							copiedLabel={t('copied')}
							disabled={!isRequiredFieldsFilled}
							size="sm"
						/>
						<CopyButton
							text={commitMessage}
							label={t('copy')}
							copiedLabel={t('copied')}
							disabled={!isRequiredFieldsFilled}
							variant="default"
							size="sm"
						/>
					</div>
				</div>

				{/* Uzun mesajda sayfa değil yalnızca bu alan kayar */}
				<pre className="custom-scrollbar whitespace-pre-wrap break-words p-4 font-mono text-sm lg:min-h-[4rem] lg:flex-1 lg:overflow-y-auto">
					{commitMessage}
				</pre>

				{(headerHint || !isRequiredFieldsFilled) && (
					<p
						role="status"
						className={`border-t border-neutral-200 px-4 py-2 text-sm dark:border-neutral-800 ${
							headerHint ? headerColor : 'text-muted-foreground'
						}`}
					>
						{headerHint || t('missingRequired')}
					</p>
				)}
			</section>
		</div>
	)
}
