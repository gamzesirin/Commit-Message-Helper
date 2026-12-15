/** Başlık satırı için önerilen uzunluk (git log --oneline, GitHub listeleri). */
export const HEADER_SOFT_LIMIT = 50
/** Başlık satırı için üst sınır; bunu aşan başlıklar çoğu araçta kesilir. */
export const HEADER_HARD_LIMIT = 72

export interface CommitMessageInput {
	type?: string
	scope?: string
	description?: string
	body?: string
	footer?: string
	breaking?: boolean
	breakingDescription?: string
}

const clean = (value?: string) => value?.trim() ?? ''

/**
 * `type(scope)!: description` başlık satırını üretir.
 * `placeholders` açıkken boş alanlar önizleme için `type`, `scope`, `description` olarak kalır.
 */
export function generateCommitHeader(input: CommitMessageInput, { placeholders = true } = {}): string {
	const type = clean(input.type) || (placeholders ? 'type' : '')
	const scope = clean(input.scope) || (placeholders ? 'scope' : '')
	const description = clean(input.description) || (placeholders ? 'description' : '')

	return `${type}${scope ? `(${scope})` : ''}${input.breaking ? '!' : ''}: ${description}`
}

/** Kullanıcının gerçekten yazdığı başlığın uzunluğu; hiçbir alan dolu değilse 0. */
export function getHeaderLength(input: CommitMessageInput): number {
	if (!clean(input.type) && !clean(input.scope) && !clean(input.description)) return 0
	return generateCommitHeader(input, { placeholders: false }).length
}

export function generateCommitMessage(input: CommitMessageInput): string {
	const parts = [generateCommitHeader(input)]

	const body = clean(input.body)
	if (body) parts.push(body)

	const footers: string[] = []
	const breakingDescription = clean(input.breakingDescription)
	if (input.breaking && breakingDescription) footers.push(`BREAKING CHANGE: ${breakingDescription}`)
	const footer = clean(input.footer)
	if (footer) footers.push(footer)
	if (footers.length > 0) parts.push(footers.join('\n'))

	return parts.join('\n\n')
}

const shellQuote = (value: string) => `'${value.replace(/'/g, `'\\''`)}'`

/**
 * Mesajı çalıştırılabilir bir `git commit` komutuna çevirir. Her paragraf ayrı bir `-m` olur;
 * git bunları boş satırla birleştirir. Tek tırnak kullanılır çünkü çift tırnak içinde
 * `!` (breaking change), `$` ve `` ` `` kabuk tarafından yorumlanır.
 */
export function toGitCommitCommand(message: string): string {
	const paragraphs = message.split(/\n{2,}/).filter((paragraph) => paragraph.trim() !== '')
	return ['git commit', ...paragraphs.map((paragraph) => `-m ${shellQuote(paragraph)}`)].join(' ')
}
