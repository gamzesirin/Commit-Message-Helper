'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageToggle } from '@/components/LanguageToggle'
import { AppBackground } from '@/components/AppBackground'
import { Landing } from '@/components/Landing'
import { motion, MotionConfig } from 'framer-motion'
import { CommitForm } from '@/components/CommitForm'
import { GuideContent } from '@/components/GuideContent'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

// -mx-1 px-1: kaydırma alanı odak çerçevelerini kenardan kesmesin
const panelClass = 'mt-0 -mx-1 px-1 lg:min-h-0 lg:flex-1 lg:overflow-y-auto custom-scrollbar'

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
			<MotionConfig reducedMotion="user">
				<AppBackground />
				{controls}
				<Landing title={t('meta.title')} startLabel={t('landing.start')} onStart={() => setIsStarted(true)} />
			</MotionConfig>
		)
	}

	return (
		<MotionConfig reducedMotion="user">
			<AppBackground />
			{/* Geniş ekranda kart ekran yüksekliğine sığar ve sayfa kaymaz; dar ekranda normal akışta kayar. */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="relative z-20 mx-auto flex w-full max-w-6xl items-center p-4 lg:h-dvh lg:p-3"
			>
				<Card className="w-full backdrop-blur-md bg-white/80 dark:bg-black/80 lg:h-full lg:max-h-[46rem]">
					<CardContent className="p-4 sm:p-5 lg:h-full">
						<Tabs defaultValue="guide" className="flex w-full flex-col lg:h-full">
							<div className="mb-4 flex items-center gap-2">
								<TabsList className="h-10 flex-1">
									<TabsTrigger value="guide" className="flex-1">
										{t('tabs.guide')}
									</TabsTrigger>
									<TabsTrigger value="form" className="flex-1">
										{t('tabs.form')}
									</TabsTrigger>
								</TabsList>
								<LanguageToggle />
								<ThemeToggle />
							</div>

							{/* overflow-y-auto yalnızca çok kısa pencereler için yedek: içerik sığmazsa sayfa değil bu alan kayar */}
							<TabsContent value="guide" className={panelClass}>
								<GuideContent />
							</TabsContent>

							{/* forceMount: kılavuza bakıp dönünce formda yazılanlar kaybolmasın */}
							<TabsContent value="form" forceMount className={`${panelClass} data-[state=inactive]:hidden`}>
								<CommitForm />
							</TabsContent>
						</Tabs>
					</CardContent>
				</Card>
			</motion.div>
		</MotionConfig>
	)
}
