import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/servicos', destination: '/solucoes', permanent: true },
      { source: '/sobre', destination: '/o-metodo', permanent: true },
    ]
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
}

export default nextConfig
