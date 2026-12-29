/** @type {import('next').NextConfig} */
const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare')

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
