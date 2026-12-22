import path from 'node:path';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // `next dev` would otherwise write an AGENTS.md file into the project (owner rule: no such
  // files in the repo).
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Demo photos are hot-linked from these hosts (src/config/photos.ts).
  images: {
    // AVIF first (about a third smaller than WebP), WebP for browsers without it.
    formats: ['image/avif', 'image/webp'],
    // Optimised photos stay cached for 30 days, so visitors rarely wait for the photo hosts.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'live.staticflickr.com' },
      { protocol: 'https', hostname: 'images.rawpixel.com' },
      { protocol: 'https', hostname: 'pd.w.org' },
      { protocol: 'https', hostname: 'cdn.stocksnap.io' },
    ],
  },
  // Lets every module write `@use 'abstracts' as *;` wherever it lives.
  sassOptions: { loadPaths: [path.join(process.cwd(), 'src/styles')] },
};

export default withNextIntl(nextConfig);
