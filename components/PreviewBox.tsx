import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface PreviewBoxProps {
	message: string
	className?: string
}

export function PreviewBox({ message, className }: PreviewBoxProps) {
	return (
		<Card
			className={cn(
				'flex w-full flex-col bg-white/50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800',
				className
			)}
		>
			{/* Uzun mesajda sayfa değil yalnızca bu kutu kayar */}
			<CardContent className="p-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto custom-scrollbar">
				<pre className="whitespace-pre-wrap break-words font-mono text-sm">{message}</pre>
			</CardContent>
		</Card>
	)
}
