'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { commitFormSchema, type CommitFormData, commitTypeEnum } from '@/lib/schemas/commit-form-schema'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { PreviewBox } from '@/components/PreviewBox'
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
	const headerHint = { ok: t('headerOk'), long: t('headerLong'), tooLong: t('headerTooLong') }[headerState]

	const handleInputChange = (field: TextField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setValue(field, e.target.value, { shouldValidate: true })
	}

	const inputClass = 'bg-white/50 dark:bg-neutral-900/50'
	const required = <span className="text-red-500 ml-1">*</span>

	return (
		<div className="flex flex-col gap-4 lg:h-full">
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr]">
				<div className="space-y-2">
					<Label className="flex items-center">
						{t('type')}
						{required}
					</Label>
					<Select
						onValueChange={(value) => setValue('type', value as CommitFormData['type'], { shouldValidate: true })}
					>
						<SelectTrigger className={touchedFields.type && !formValues.type ? 'border-red-500' : ''}>
							<SelectValue placeholder={t('typePlaceholder')} />
						</SelectTrigger>
						<SelectContent>
							{commitTypeEnum.options.map((type) => (
								<SelectItem key={type} value={type}>
									{type}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{touchedFields.type && !formValues.type && (
						<p className="text-sm text-red-500">{t('errors.typeRequired')}</p>
					)}
				</div>

				<div className="space-y-2">
					<Label className="flex items-center">
						{t('scope')}
						{required}
					</Label>
					<Input
						value={formValues.scope || ''}
						onChange={handleInputChange('scope')}
						placeholder={t('scopePlaceholder')}
						className={`${inputClass} ${touchedFields.scope && errors.scope ? 'border-red-500' : ''}`}
					/>
					{touchedFields.scope && errors.scope?.message && (
						<p className="text-sm text-red-500">{t(`errors.${errors.scope.message}`)}</p>
					)}
				</div>

				<div className="space-y-2 md:col-span-2 lg:col-span-1">
					<Label className="flex items-center">
						{t('description')}
						{required}
					</Label>
					<Input
						value={formValues.description || ''}
						onChange={handleInputChange('description')}
						placeholder={t('descriptionPlaceholder')}
						className={`${inputClass} ${touchedFields.description && errors.description ? 'border-red-500' : ''}`}
					/>
					{touchedFields.description && errors.description?.message && (
						<p className="text-sm text-red-500">{t(`errors.${errors.description.message}`)}</p>
					)}
				</div>
			</div>

			<div className="grid gap-4 lg:grid-cols-2">
				<div className="flex flex-col gap-2">
					<Label>{t('body')}</Label>
					<Textarea
						value={formValues.body || ''}
						onChange={handleInputChange('body')}
						placeholder={t('bodyPlaceholder')}
						rows={4}
						className={`${inputClass} resize-none lg:flex-1`}
					/>
				</div>

				<div className="space-y-4">
					<div className="space-y-3 rounded-md border border-neutral-200 dark:border-neutral-800 p-3">
						<label className="flex items-start gap-3 cursor-pointer">
							<input
								type="checkbox"
								checked={Boolean(formValues.breaking)}
								onChange={(e) => setValue('breaking', e.target.checked)}
								className="mt-0.5 h-4 w-4 shrink-0 accent-neutral-900 dark:accent-neutral-100"
							/>
							<span className="space-y-1">
								<span className="block text-sm font-medium leading-none">{t('breaking')}</span>
								<span className="block text-sm text-muted-foreground">{t('breakingHint')}</span>
							</span>
						</label>

						{formValues.breaking && (
							<Input
								value={formValues.breakingDescription || ''}
								onChange={handleInputChange('breakingDescription')}
								placeholder={t('breakingDescription')}
								aria-label={t('breakingDescription')}
								className={inputClass}
							/>
						)}
					</div>

					<div className="space-y-2">
						<Label>{t('footer')}</Label>
						<Input
							value={formValues.footer || ''}
							onChange={handleInputChange('footer')}
							placeholder={t('footerPlaceholder')}
							className={inputClass}
						/>
					</div>
				</div>
			</div>

			{/* Önizleme formun altında tam genişlikte durur ve kartta kalan yüksekliği doldurur */}
			<div className="flex flex-col gap-2 lg:min-h-0 lg:flex-1">
				<div className="flex items-baseline justify-between gap-4">
					<Label>{t('preview')}</Label>
					<span className={`text-xs font-mono tabular-nums ${headerColor}`} title={headerHint}>
						{t('headerLength')}: {headerLength}/{headerState === 'ok' ? HEADER_SOFT_LIMIT : HEADER_HARD_LIMIT}
					</span>
				</div>
				<PreviewBox message={commitMessage} className="lg:min-h-[4.5rem] lg:flex-1" />
				{headerState !== 'ok' && (
					<p className={`text-sm ${headerColor}`} role="status">
						{headerHint}
					</p>
				)}
			</div>

			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-sm text-muted-foreground">{t('requiredNote')}</p>
				<div className="flex flex-wrap gap-2">
					<CopyButton
						text={toGitCommitCommand(commitMessage)}
						label={t('copyCommand')}
						copiedLabel={t('copied')}
						disabled={!isRequiredFieldsFilled}
					/>
					<CopyButton
						text={commitMessage}
						label={t('copy')}
						copiedLabel={t('copied')}
						disabled={!isRequiredFieldsFilled}
						variant="default"
					/>
				</div>
			</div>
		</div>
	)
}
