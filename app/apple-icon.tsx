import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

// app/icon.svg ile aynı işaret: git commit düğümü
export default function AppleIcon() {
	return new ImageResponse(
		(
			<div
				style={{
					width: '100%',
					height: '100%',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					background: '#0a0a0a'
				}}
			>
				<div style={{ width: 38, height: 17, borderRadius: 9, background: '#fafafa', marginRight: -4 }} />
				<div
					style={{
						width: 78,
						height: 78,
						borderRadius: 39,
						border: '17px solid #fafafa',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center'
					}}
				>
					<div style={{ width: 20, height: 20, borderRadius: 10, background: '#34d399' }} />
				</div>
				<div style={{ width: 38, height: 17, borderRadius: 9, background: '#fafafa', marginLeft: -4 }} />
			</div>
		),
		size
	)
}
