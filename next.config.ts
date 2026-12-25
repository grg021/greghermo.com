import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
]

const nextConfig: NextConfig = {
  images: {
    // The profile photo on the home page is rendered at quality 100
    qualities: [75, 100],
  },
  redirects() {
    // The NextSet topic has a page of its own (lib/topics.json)
    return Promise.resolve([{ source: '/posts/topics/nextset', destination: '/nextset', permanent: true }])
  },
  headers() {
    // Files in public/ keep their names when they change, so they are cached for a day rather than for good
    const cached = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }]
    return Promise.resolve([
      { source: '/:path*', headers: securityHeaders },
      { source: '/assets/:path*', headers: cached },
      { source: '/kit/:path*', headers: cached },
    ])
  },
}

export default nextConfig
