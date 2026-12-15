'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageToggle } from '@/components/LanguageToggle'
import { BackgroundPaths } from '@/components/ui/background-paths'
import { motion } from 'framer-motion'
import { CommitForm } from '@/components/CommitForm'
import { GuideContent } from '@/components/GuideContent'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

export default function Home() {
	const [isStarted, setIsStarted] = useState(false)
	const t = useTranslations()

	const controls = (
		<div className="fixed top-4 right-4 z-30 flex items-center gap-1">
			<LanguageToggle />
			<ThemeToggle />
		</div>
	)

	if (!isStarted) {
		return (
			<>
				{controls}
				<BackgroundPaths title={t('meta.title')} startLabel={t('landing.start')} onStart={() => setIsStarted(true)} />
			</>
		)
	}

	return (
		<>
			{controls}
			<BackgroundPaths title={t('meta.title')}>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="relative z-20 container mx-auto p-4 pt-16 max-w-4xl"
				>
					<Card className="backdrop-blur-md bg-white/80 dark:bg-black/80">
						<CardContent className="p-6">
							<Tabs defaultValue="guide" className="w-full">
								<TabsList className="w-full mb-6">
									<TabsTrigger value="guide" className="flex-1">
										{t('tabs.guide')}
									</TabsTrigger>
									<TabsTrigger value="form" className="flex-1">
										{t('tabs.form')}
									</TabsTrigger>
								</TabsList>

								<div className="min-h-[600px]">
									<TabsContent value="guide" className="mt-6 h-[600px] overflow-y-auto custom-scrollbar">
										<GuideContent />
									</TabsContent>

									<TabsContent value="form" className="mt-6">
										<CommitForm />
									</TabsContent>
								</div>
							</Tabs>
						</CardContent>
					</Card>
				</motion.div>
			</BackgroundPaths>
		</>
	)
}
