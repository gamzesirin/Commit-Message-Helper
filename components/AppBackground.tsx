/**
 * Sade, hareketsiz arka plan: üstte yumuşak bir renk ışığı ve ince çizgilerden küçük kareli bir desen.
 * Desen yukarıdan aşağı sönerek kaybolur, böylece içeriğin arkası temiz kalır. Sayfa kaysa da yerinde durur.
 */
export function AppBackground() {
	return (
		<div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-background">
			{/* renk: üstten yayılan mor-mavi ışık */}
			<div
				className="absolute inset-x-0 top-0 h-[32rem]
				bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,theme(colors.indigo.300/45%),transparent_70%)]
				dark:bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,theme(colors.indigo.500/22%),transparent_70%)]"
			/>
			{/* desen: 24 piksellik ince çizgili kareler */}
			<div
				className="absolute inset-0 bg-[size:24px_24px]
				bg-[linear-gradient(to_right,theme(colors.indigo.900/9%)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.indigo.900/9%)_1px,transparent_1px)]
				dark:bg-[linear-gradient(to_right,theme(colors.indigo.200/7%)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.indigo.200/7%)_1px,transparent_1px)]
				[mask-image:radial-gradient(ellipse_80%_75%_at_50%_0%,black_30%,transparent_100%)]"
			/>
		</div>
	)
}
