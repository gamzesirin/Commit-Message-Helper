/**
 * Yalnızca Tailwind ile çizilen, hareketsiz arka plan. Motif bir git geçmişi: kenarlarda uçları sönen
 * ince dal çizgileri ve üzerlerinde commit düğümleri (ikondaki halka). Köşelerde iki yumuşak ışık var.
 * Orta alan boş kalır ki başlık ve kart rahat okunsun. Sayfa kaysa da yerinde durur.
 */

// Tailwind sınıfları tam yazılmalı (birleştirilerek üretilirse derlemeye girmez).
const RAILS = [
	{ position: 'left-[6%]', visibility: '', nodes: [{ top: 'top-[24%]' }, { top: 'top-[68%]', accent: true }] },
	{ position: 'left-[13%]', visibility: 'hidden md:block', nodes: [{ top: 'top-[46%]' }] },
	{ position: 'right-[13%]', visibility: 'hidden md:block', nodes: [{ top: 'top-[58%]' }] },
	{ position: 'right-[6%]', visibility: '', nodes: [{ top: 'top-[30%]', accent: true }, { top: 'top-[76%]' }] }
]

export function AppBackground() {
	return (
		<div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden bg-white dark:bg-neutral-950">
			<div
				className="absolute inset-0
				bg-[radial-gradient(ellipse_55%_60%_at_12%_0%,theme(colors.emerald.200/60%),transparent_70%)]
				dark:bg-[radial-gradient(ellipse_55%_60%_at_12%_0%,theme(colors.emerald.500/18%),transparent_70%)]"
			/>
			<div
				className="absolute inset-0
				bg-[radial-gradient(ellipse_55%_60%_at_92%_100%,theme(colors.sky.200/55%),transparent_70%)]
				dark:bg-[radial-gradient(ellipse_55%_60%_at_92%_100%,theme(colors.sky.500/14%),transparent_70%)]"
			/>

			{RAILS.map((rail) => (
				<div
					key={rail.position}
					className={`absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-neutral-300 to-transparent dark:via-neutral-700 ${rail.position} ${rail.visibility}`}
				>
					{rail.nodes.map((node) => (
						<span
							key={node.top}
							className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 bg-white dark:bg-neutral-950 ${node.top} ${
								node.accent
									? 'border-emerald-400 shadow-[0_0_0_5px_theme(colors.emerald.400/15%)]'
									: 'border-neutral-300 dark:border-neutral-600'
							}`}
						/>
					))}
				</div>
			))}
		</div>
	)
}
