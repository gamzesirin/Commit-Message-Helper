import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { LocaleProvider } from '@/components/LocaleProvider'

// latin-ext: Türkçe harfler (ğ, ş, ı, İ) için
const sans = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-sans' })
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono' })

export const metadata: Metadata = {
	description: 'Conventional Commits standartlarına uygun commit mesajları oluşturun'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="tr" suppressHydrationWarning>
			<body className={`${sans.variable} ${mono.variable} font-sans`}>
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
					<LocaleProvider>{children}</LocaleProvider>
				</ThemeProvider>
			</body>
		</html>
	)
}
