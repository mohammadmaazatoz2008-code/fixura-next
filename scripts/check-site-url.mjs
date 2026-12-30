// Runs after `next build` (npm "postbuild"). Warns when the built pages still carry a placeholder web address.
import fs from 'node:fs';

const robots = fs.existsSync('out/robots.txt') ? fs.readFileSync('out/robots.txt', 'utf8') : '';
const url = robots.match(/Sitemap:\s*(\S+)\/sitemap\.xml/)?.[1] ?? '';
if (/localhost|example\.com/.test(url))
  console.warn(`\nWARNING: this build uses ${url} for its search and share tags.\nSet NEXT_PUBLIC_SITE_URL to your real domain (see .env.example) before you publish it.\n`);
