import { describe, expect, it } from 'vitest'
import {
	generateCommitHeader,
	generateCommitMessage,
	getHeaderLength,
	isHeaderComplete,
	toGitCommitCommand
} from './generateCommitMessage'

describe('generateCommitHeader', () => {
	it('builds type(scope): description', () => {
		expect(generateCommitHeader({ type: 'feat', scope: 'auth', description: 'add login' })).toBe(
			'feat(auth): add login'
		)
	})

	it('keeps placeholders for empty fields', () => {
		expect(generateCommitHeader({})).toBe('type: description')
		expect(generateCommitHeader({ type: 'fix' })).toBe('fix: description')
		expect(generateCommitHeader({ scope: 'ui' })).toBe('type(ui): description')
	})

	it('adds ! before the colon for breaking changes', () => {
		expect(generateCommitHeader({ type: 'feat', scope: 'api', description: 'drop v1', breaking: true })).toBe(
			'feat(api)!: drop v1'
		)
	})

	it('does not confuse field values with placeholder names', () => {
		expect(generateCommitHeader({ type: 'docs', scope: 'description', description: 'explain type field' })).toBe(
			'docs(description): explain type field'
		)
	})

	it('trims surrounding whitespace', () => {
		expect(generateCommitHeader({ type: 'fix', scope: ' ui ', description: '  align button ' })).toBe(
			'fix(ui): align button'
		)
	})

	it('omits the parentheses when there is no scope', () => {
		expect(generateCommitMessage({ type: 'docs', description: 'update readme' })).toBe('docs: update readme')
		expect(generateCommitHeader({ type: 'feat', scope: '  ', description: 'x', breaking: true })).toBe('feat!: x')
	})

	it('omits empty parts when placeholders are off', () => {
		expect(generateCommitHeader({ type: 'docs', description: 'update readme' }, { placeholders: false })).toBe(
			'docs: update readme'
		)
	})
})

describe('getHeaderLength', () => {
	it('is 0 when nothing is filled in', () => {
		expect(getHeaderLength({})).toBe(0)
		expect(getHeaderLength({ breaking: true })).toBe(0)
	})

	it('counts the whole header line including the ! marker', () => {
		expect(getHeaderLength({ type: 'feat', scope: 'api', description: 'drop v1' })).toBe('feat(api): drop v1'.length)
		expect(getHeaderLength({ type: 'feat', scope: 'api', description: 'drop v1', breaking: true })).toBe(
			'feat(api)!: drop v1'.length
		)
	})
})

describe('generateCommitMessage', () => {
	const base = { type: 'feat', scope: 'api', description: 'drop v1' }

	it('returns only the header when there is no body or footer', () => {
		expect(generateCommitMessage(base)).toBe('feat(api): drop v1')
	})

	it('separates body and footer with blank lines', () => {
		expect(generateCommitMessage({ ...base, body: 'Removes old routes.', footer: 'Closes #12' })).toBe(
			'feat(api): drop v1\n\nRemoves old routes.\n\nCloses #12'
		)
	})

	it('ignores whitespace-only body and footer', () => {
		expect(generateCommitMessage({ ...base, body: '  \n ', footer: ' ' })).toBe('feat(api): drop v1')
	})

	it('adds a BREAKING CHANGE footer in the same block as other footers', () => {
		expect(
			generateCommitMessage({
				...base,
				breaking: true,
				breakingDescription: 'v1 endpoints are removed',
				footer: 'Closes #12'
			})
		).toBe('feat(api)!: drop v1\n\nBREAKING CHANGE: v1 endpoints are removed\nCloses #12')
	})

	it('adds only the ! marker when the breaking description is empty', () => {
		expect(generateCommitMessage({ ...base, breaking: true })).toBe('feat(api)!: drop v1')
	})

	it('ignores the breaking description when breaking is off', () => {
		expect(generateCommitMessage({ ...base, breakingDescription: 'ignored' })).toBe('feat(api): drop v1')
	})
})

describe('toGitCommitCommand', () => {
	it('wraps a single-line message in one -m', () => {
		expect(toGitCommitCommand('feat(api)!: drop v1')).toBe("git commit -m 'feat(api)!: drop v1'")
	})

	it('uses one -m per paragraph', () => {
		expect(toGitCommitCommand('fix(ui): align\n\nBody line 1\nBody line 2\n\nCloses #1')).toBe(
			"git commit -m 'fix(ui): align' -m 'Body line 1\nBody line 2' -m 'Closes #1'"
		)
	})

	it('escapes single quotes', () => {
		expect(toGitCommitCommand("fix(ui): don't crash")).toBe("git commit -m 'fix(ui): don'\\''t crash'")
	})

	it('leaves shell-special characters untouched inside single quotes', () => {
		expect(toGitCommitCommand('fix(sh): handle $HOME and `cmd` and "quotes"')).toBe(
			`git commit -m 'fix(sh): handle $HOME and \`cmd\` and "quotes"'`
		)
	})
})

describe('untrusted input', () => {
	const base = { type: 'fix', scope: 'ui', description: 'align' }

	it('strips terminal escape sequences and other control characters', () => {
		const message = generateCommitMessage({ ...base, body: 'safe\u001b[201~; rm -rf ~\u0007\u0000 text' })
		expect(message).toBe('fix(ui): align\n\nsafe[201~; rm -rf ~ text')
		expect(message).not.toMatch(/[\u0000-\u0008\u000B-\u001F\u007F]/)
	})

	it('strips bidirectional override characters', () => {
		expect(generateCommitMessage({ ...base, description: 'ali\u202Egn' })).toBe('fix(ui): align')
	})

	it('keeps the header on a single line', () => {
		expect(generateCommitMessage({ ...base, description: 'align\n\nBREAKING CHANGE: fake' })).toBe(
			'fix(ui): align BREAKING CHANGE: fake'
		)
	})

	it('normalises Windows line endings in the body', () => {
		expect(generateCommitMessage({ ...base, body: 'line 1\r\nline 2' })).toBe('fix(ui): align\n\nline 1\nline 2')
	})

	it('cannot break out of the quoted git command', () => {
		const command = toGitCommitCommand(
			generateCommitMessage({ ...base, description: "x'; touch pwned; echo '", body: '$(touch pwned) `touch pwned` "$HOME"' })
		)
		expect(command).toBe(
			`git commit -m 'fix(ui): x'\\''; touch pwned; echo '\\''' -m '$(touch pwned) \`touch pwned\` "$HOME"'`
		)
	})
})

describe('regressions found by QA', () => {
	const base = { type: 'feat', scope: 'api', description: 'drop v1' }

	it('treats whitespace-only or invisible required fields as empty', () => {
		expect(isHeaderComplete(base)).toBe(true)
		expect(isHeaderComplete({ ...base, description: '   ' })).toBe(false)
		expect(isHeaderComplete({ ...base, scope: '' })).toBe(true)
		expect(isHeaderComplete({ ...base, description: '\u200E' })).toBe(false)
		expect(isHeaderComplete({ ...base, description: '\u0007' })).toBe(false)
		expect(isHeaderComplete({ ...base, type: undefined })).toBe(false)
	})

	it('keeps the indentation of the first body line', () => {
		expect(generateCommitMessage({ ...base, body: '  - a\n  - b' })).toBe('feat(api): drop v1\n\n  - a\n  - b')
		expect(generateCommitMessage({ ...base, body: '\n \n    code\n    more\n\n' })).toBe(
			'feat(api): drop v1\n\n    code\n    more'
		)
	})

	it('replaces tabs so a pasted command cannot trigger shell completion', () => {
		const message = generateCommitMessage({ ...base, description: 'a\tb', body: 'col1\tcol2' })
		expect(message).toBe('feat(api): a b\n\ncol1    col2')
		expect(toGitCommitCommand(message)).not.toContain('\t')
	})

	it('treats Unicode line separators as line breaks and strips the Arabic letter mark', () => {
		expect(generateCommitHeader({ ...base, scope: 'a\u2028b', description: 'x\u061Cy' })).toBe('feat(a b): xy')
		expect(generateCommitMessage({ ...base, body: 'one\u2029two' })).toBe('feat(api): drop v1\n\none\ntwo')
	})

	it('supports several footers, one per line', () => {
		expect(generateCommitMessage({ ...base, footer: 'Closes #123\nRefs #456' })).toBe(
			'feat(api): drop v1\n\nCloses #123\nRefs #456'
		)
	})

	it('returns an empty command for an empty message instead of a bare git commit', () => {
		expect(toGitCommitCommand('')).toBe('')
		expect(toGitCommitCommand(' \n\n ')).toBe('')
	})
})
