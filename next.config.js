/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    agentUpgrade: "security"
  },
  turbopack: {
    root: process.cwd()
  }
}

module.exports = nextConfig
