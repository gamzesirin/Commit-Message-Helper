'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type { ThemeProviderProps } from 'next-themes'

// next-themes, temayı sayfa boyanmadan uygulamak için satır içi bir <script> çizer. Bu betik yalnızca
// sunucudan gelen HTML'de çalışmalı; React 19 tarayıcıda yeniden çizerken "Encountered a script tag"
// uyarısı veriyor. Tarayıcıda türünü veri olarak işaretleyince React onu çalıştırılacak betik saymıyor.
const scriptProps = typeof window === 'undefined' ? undefined : ({ type: 'application/json' } as const)

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
	return (
		<NextThemesProvider scriptProps={scriptProps} {...props}>
			{children}
		</NextThemesProvider>
	)
}
