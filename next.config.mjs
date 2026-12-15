const isDev = process.env.NODE_ENV !== 'production'

// Uygulama yalnızca kendi dosyalarını yükler; dışarıdan betik, çerçeve ya da eklenti çalıştıramaz.
// 'unsafe-inline': Next.js ve next-themes sayfaya satır içi betik/stil ekliyor, nonce kullanılmadığı için gerekli.
// Geliştirme modunda hızlı yenileme eval ve WebSocket kullanır.
const contentSecurityPolicy = [
	"default-src 'self'",
	`script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data:",
	"font-src 'self'",
	`connect-src 'self'${isDev ? ' ws:' : ''}`,
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'none'"
].join('; ')

/** @type {import('next').NextConfig} */
const nextConfig = {
	poweredByHeader: false,
	async headers() {
		return [
			{
				source: '/:path*',
				headers: [
					{ key: 'Content-Security-Policy', value: contentSecurityPolicy },
					{ key: 'X-Content-Type-Options', value: 'nosniff' },
					{ key: 'X-Frame-Options', value: 'DENY' },
					{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
					{ key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
				]
			}
		]
	}
}

export default nextConfig
