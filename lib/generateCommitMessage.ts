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
const BIDI_CHARS = /[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g
// Unicode satır/paragraf ayırıcıları: kabuk için sıradan karakter ama birçok araç satır sonu sayar
const LINE_BREAKS = /\r\n?|[\u2028\u2029]/g

// Sekme boşluğa çevrilir: komut terminale yapıştırılınca sekme, dosya adı tamamlamayı tetikleyip mesajı bozabiliyor
const sanitize = (value: string) =>
	value.replace(LINE_BREAKS, '\n').replace(/\t/g, '    ').replace(CONTROL_CHARS, '').replace(BIDI_CHARS, '')

// Çok satırlı alanlar (detay, alt bilgi): baştaki boş satırlar ve sondaki boşluk atılır,
// ilk satırın girintisi korunur (madde işaretli ya da kod içeren gövdeler bozulmasın)
const clean = (value?: string) =>
	sanitize(value ?? '')
		.replace(/^(?:[^\S\n]*\n)+/, '')
		.trimEnd()

// Başlık alanları tek satırdır: satır sonu başlığı bölüp gövdeye taşırdı
const cleanLine = (value?: string) => sanitize(value ?? '').trim().replace(/\s+/g, ' ')

/** Zorunlu iki alan (tür ve açıklama) gerçekten dolu mu? Yalnızca boşluk ya da görünmez karakter içeren alan boş sayılır. */
export function isHeaderComplete(input: CommitMessageInput): boolean {
	return Boolean(cleanLine(input.type) && cleanLine(input.description))
}

/**
 * `type(scope)!: description` başlık satırını üretir.
 * `placeholders` açıkken boş zorunlu alanlar önizleme için `type` ve `description` olarak kalır.
 * Kapsam standartta opsiyoneldir: boşsa parantez hiç yazılmaz (`docs: update readme`).
 */
export function generateCommitHeader(input: CommitMessageInput, { placeholders = true } = {}): string {
	const type = cleanLine(input.type) || (placeholders ? 'type' : '')
	const scope = cleanLine(input.scope)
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
 * git bunları boş satırla birleştirir. Komut bash, zsh ve Git Bash içindir (cmd.exe tek tırnağı
 * tanımaz). Boş mesajda boş metin döner. Tek tırnak kullanılır çünkü çift tırnak içinde
 * `!` (breaking change), `$` ve `` ` `` kabuk tarafından yorumlanır.
 */
export function toGitCommitCommand(message: string): string {
	const paragraphs = message.split(/\n{2,}/).filter((paragraph) => paragraph.trim() !== '')
	if (paragraphs.length === 0) return ''
	return ['git commit', ...paragraphs.map((paragraph) => `-m ${shellQuote(paragraph)}`)].join(' ')
}
