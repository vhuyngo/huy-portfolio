/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/huy-portfolio',
  assetPrefix: '/huy-portfolio/',
  images: { 
    unoptimized: true 
  },
  output: 'export',
  trailingSlash: true
};

module.exports = nextConfig;
