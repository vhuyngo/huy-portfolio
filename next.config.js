/** @type {import('next').NextConfig} */
const basePath = '/huy-portfolio'

const nextConfig = {
  basePath,
  assetPrefix: `${basePath}/`,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: { 
    unoptimized: true 
  },
  output: 'export',
  trailingSlash: true
};

module.exports = nextConfig;
