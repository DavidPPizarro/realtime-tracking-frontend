import type { NextConfig } from 'next'

const ENGINE_URL = process.env.ENGINE_URL ?? 'http://127.0.0.1:3000'

const nextConfig: NextConfig = {
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: `${ENGINE_URL}/:path*`
            }
        ]
    }
}

export default nextConfig
