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
    return Promise.resolve([{ source: '/:path*', headers: securityHeaders }])
  },
}

export default nextConfig
