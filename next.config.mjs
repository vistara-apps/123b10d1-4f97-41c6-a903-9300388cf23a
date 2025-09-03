/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['ipfs.io', 'gateway.pinata.cloud'],
    unoptimized: true
  },
  experimental: {
    optimizePackageImports: ['@coinbase/onchainkit']
  }
};

export default nextConfig;
