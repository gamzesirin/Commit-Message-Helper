'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface LandingProps {
	title: string
	startLabel: string
	onStart: () => void
}

export function Landing({ title, startLabel, onStart }: LandingProps) {
	const words = title.split(' ')

	return (
		<div className="relative z-10 flex min-h-dvh w-full items-center justify-center px-4 text-center md:px-6">
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 2 }}
				className="max-w-4xl mx-auto"
			>
				<h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-8 tracking-tighter leading-[1.15] py-2">
					{words.map((word, wordIndex) => (
						<span key={wordIndex} className="inline-block mr-4 last:mr-0">
							{word.split('').map((letter, letterIndex) => (
								<motion.span
									key={`${wordIndex}-${letterIndex}`}
									initial={{ y: 100, opacity: 0 }}
									animate={{ y: 0, opacity: 1 }}
									transition={{
										delay: wordIndex * 0.1 + letterIndex * 0.03,
										type: 'spring',
										stiffness: 150,
										damping: 25
									}}
									className="inline-block text-transparent bg-clip-text
									bg-gradient-to-r from-neutral-900 to-neutral-700/80
									dark:from-white dark:to-white/80"
								>
									{letter}
								</motion.span>
							))}
						</span>
					))}
				</h1>

				<button
					onClick={onStart}
					className="group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-base font-medium
					bg-neutral-950 text-white dark:bg-white dark:text-neutral-950
					shadow-lg shadow-black/10 dark:shadow-white/10
					transition duration-300 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]
					focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2
					focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950"
				>
					<span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
					{startLabel}
					<span
						className="flex h-9 w-9 items-center justify-center rounded-full
						bg-white/15 dark:bg-neutral-950/10 transition-transform duration-300 group-hover:translate-x-0.5"
						aria-hidden="true"
					>
						<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
					</span>
				</button>
			</motion.div>
		</div>
	)
}
