/** @type {import('next').NextConfig} */
const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare')

// The local Next dev server needs Wrangler's Cloudflare runtime. Production
// builds do not: OpenNext injects the Worker context at runtime, and starting
// Wrangler here makes CI providers such as Vercel require CLOUDFLARE_API_TOKEN.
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
