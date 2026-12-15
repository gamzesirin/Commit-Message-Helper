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

// Yapıştırılan metinden gelebilecek görünmez karakterler: terminal kaçış dizileri (ESC gibi kontrol
// karakterleri) yapıştırılan komutu değiştirebilir, çift yönlü metin işaretleri mesajı olduğundan farklı gösterebilir.
const CONTROL_CHARS = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g
const BIDI_CHARS = /[‎‏‪-‮⁦-⁩]/g

const sanitize = (value: string) => value.replace(/\r\n?/g, '\n').replace(CONTROL_CHARS, '').replace(BIDI_CHARS, '')

const clean = (value?: string) => sanitize(value ?? '').trim()

// Başlık alanları tek satırdır: satır sonu başlığı bölüp gövdeye taşırdı
const cleanLine = (value?: string) => clean(value).replace(/\s*\n\s*/g, ' ')

/**
 * `type(scope)!: description` başlık satırını üretir.
 * `placeholders` açıkken boş alanlar önizleme için `type`, `scope`, `description` olarak kalır.
 */
export function generateCommitHeader(input: CommitMessageInput, { placeholders = true } = {}): string {
	const type = cleanLine(input.type) || (placeholders ? 'type' : '')
	const scope = cleanLine(input.scope) || (placeholders ? 'scope' : '')
	const description = cleanLine(input.description) || (placeholders ? 'description' : '')

	return `${type}${scope ? `(${scope})` : ''}${input.breaking ? '!' : ''}: ${description}`
}

/** Kullanıcının gerçekten yazdığı başlığın uzunluğu; hiçbir alan dolu değilse 0. */
export function getHeaderLength(input: CommitMessageInput): number {
	if (!cleanLine(input.type) && !cleanLine(input.scope) && !cleanLine(input.description)) return 0
	return generateCommitHeader(input, { placeholders: false }).length
}

export function generateCommitMessage(input: CommitMessageInput): string {
	const parts = [generateCommitHeader(input)]

	const body = clean(input.body)
	if (body) parts.push(body)

	const footers: string[] = []
	const breakingDescription = cleanLine(input.breakingDescription)
	if (input.breaking && breakingDescription) footers.push(`BREAKING CHANGE: ${breakingDescription}`)
	const footer = clean(input.footer)
	if (footer) footers.push(footer)
	if (footers.length > 0) parts.push(footers.join('\n'))

	return parts.join('\n\n')
}

const shellQuote = (value: string) => `'${value.replace(/'/g, `'\\''`)}'`

/**
 * Mesajı çalıştırılabilir bir `git commit` komutuna çevirir. Her paragraf ayrı bir `-m` olur;
 * git bunları boş satırla birleştirir. Komut bash, zsh ve Git Bash içindir (cmd.exe tek tırnağı tanımaz). Tek tırnak kullanılır çünkü çift tırnak içinde
 * `!` (breaking change), `$` ve `` ` `` kabuk tarafından yorumlanır.
 */
export function toGitCommitCommand(message: string): string {
	const paragraphs = message.split(/\n{2,}/).filter((paragraph) => paragraph.trim() !== '')
	return ['git commit', ...paragraphs.map((paragraph) => `-m ${shellQuote(paragraph)}`)].join(' ')
}
