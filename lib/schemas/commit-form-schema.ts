import * as z from 'zod'

export const commitTypeEnum = z.enum([
	'feat',
	'fix',
	'docs',
	'style',
	'refactor',
	'perf',
	'test',
	'build',
	'ci',
	'chore',
	'revert'
])

// Hata mesajları çeviri anahtarıdır: messages/*.json içindeki form.errors.<anahtar>
export const commitFormSchema = z.object({
	type: commitTypeEnum,
	// Conventional Commits'te kapsam opsiyoneldir
	scope: z.string().optional(),
	description: z.string().trim().min(1, 'descriptionRequired').max(100, 'descriptionTooLong'),
	body: z.string().optional(),
	footer: z.string().optional(),
	breaking: z.boolean().optional(),
	breakingDescription: z.string().optional()
})

export type CommitFormData = z.infer<typeof commitFormSchema>
