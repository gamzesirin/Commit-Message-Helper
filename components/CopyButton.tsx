'use client'

import { Button, type ButtonProps } from '@/components/ui/button'
import { useState } from 'react'

interface CopyButtonProps {
	text: string
	label: string
	copiedLabel: string
	disabled?: boolean
	variant?: ButtonProps['variant']
}

export function CopyButton({ text, label, copiedLabel, disabled = false, variant = 'outline' }: CopyButtonProps) {
	const [copied, setCopied] = useState(false)

	const handleCopy = async (e: React.MouseEvent) => {
		e.preventDefault()

		if (disabled) return

		try {
			await navigator.clipboard.writeText(text)
			setCopied(true)

			setTimeout(() => {
				setCopied(false)
			}, 2000)
		} catch (err) {
			console.error('Copy failed:', err)
		}
	}

	return (
		<Button
			onClick={handleCopy}
			variant={variant}
			className={`min-w-[100px] transition-all duration-200 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
			disabled={disabled}
		>
			{copied ? copiedLabel : label}
		</Button>
	)
}
