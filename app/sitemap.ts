import type { MetadataRoute } from 'next';
import { CATEGORIES } from '@/data/services';
import { pageUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const PAGES = ['/', ...CATEGORIES.map((c) => '/' + c.slug), '/maintenance', '/repair-list', '/get-a-quote', '/contact', '/about', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((p) => ({ url: pageUrl(p), lastModified }));
}
