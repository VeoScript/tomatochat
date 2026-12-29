/** @type {import('next').NextConfig} */
const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare')

// This hook is for local `next dev`. Cloudflare injects the context itself
// when the application runs as an OpenNext Worker.
if (process.env.NODE_ENV === 'development') {
  initOpenNextCloudflareForDev()
}

const nextConfig = {
  reactStrictMode: true,
  env: {
    IMGBB_API: process.env.IMGBB_API
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'i.ibb.co' }
    ]
  }
}

module.exports = nextConfig
