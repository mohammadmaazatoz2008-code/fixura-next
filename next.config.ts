import type { NextConfig } from 'next';

// Static export: `next build` writes plain HTML/CSS/JS to `out/`, ready for Cloudflare Pages.
// Cache Components and Partial Prefetching are not supported with static exports, so they stay off.
const nextConfig: NextConfig = {
  output: 'export',
  // Lets phones on the same Wi-Fi open the dev server at this computer's address. Development only.
  allowedDevOrigins: ['192.168.1.24'],
  images: {
    // No image server in a static export. Images are already compressed WebP in public/assets/images.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
