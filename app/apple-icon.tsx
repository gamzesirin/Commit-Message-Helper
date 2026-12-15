import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

const ink = '#fafafa'
const faded = 'rgba(250,250,250,0.5)'

// app/icon.svg ile aynı işaret: bir commit noktası, yanında başlık satırı ve altında soluk gövde satırları
export default function AppleIcon() {
	const line = { position: 'absolute', left: 84, height: 15, borderRadius: 8 } as const

	return new ImageResponse(
		(
			<div style={{ width: '100%', height: '100%', display: 'flex', background: '#0a0a0a', position: 'relative' }}>
				<div style={{ position: 'absolute', left: 37, top: 48, width: 27, height: 27, borderRadius: 14, background: ink }} />
				<div style={{ ...line, top: 54, width: 58, background: ink }} />
				<div style={{ ...line, top: 85, width: 58, background: faded }} />
				<div style={{ ...line, top: 116, width: 36, background: faded }} />
			</div>
		),
		size
	)
}
