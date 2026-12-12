import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Build a fully static site into out/. No server, API routes or middleware.
  output: 'export',
  // /pricing -> /pricing/index.html, which every static host serves without rewrites.
  trailingSlash: true,
  images: {
    // The image optimizer needs a server. Images are served from public/ as-is.
    unoptimized: true,
  },
}

export default nextConfig
