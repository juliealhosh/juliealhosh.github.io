/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages; `npm run deploy` publishes the out/ folder
  output: 'export',
  distDir: 'out',
  images: {
    unoptimized: true,
  },
  transpilePackages: ['next-mdx-remote'],
}

module.exports = nextConfig
