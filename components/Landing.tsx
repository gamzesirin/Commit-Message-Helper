'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface LandingProps {
	title: string
	tagline: string
	startLabel: string
	onStart: () => void
}

export function Landing({ title, tagline, startLabel, onStart }: LandingProps) {
	return (
		<div className="relative z-10 flex min-h-dvh w-full items-center justify-center px-6 text-center">
			<motion.div
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, ease: 'easeOut' }}
				className="mx-auto max-w-4xl"
			>
				<h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">{title}</h1>
				<p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{tagline}</p>

				<button
					onClick={onStart}
					className="group mt-9 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background
					transition-opacity hover:opacity-85
					focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
					focus-visible:ring-offset-background"
				>
					{startLabel}
					<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
				</button>
			</motion.div>
		</div>
	)
}
