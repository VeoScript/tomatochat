/** @type {import('next').NextConfig} */
const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare')

// This must run for both local Next and Vercel's Node runtime. Prisma D1 uses
// the OpenNext context for every server-side database request, including the
// Better Auth OAuth callback.
initOpenNextCloudflareForDev()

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
