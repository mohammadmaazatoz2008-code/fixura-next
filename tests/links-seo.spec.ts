import { expect, test } from '@playwright/test';
import { PAGES } from './pages';

test.describe('links and search tags', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop', 'runs once'));

  test('every internal link and #anchor works', async ({ page, request }) => {
    const ids = new Map<string, Set<string>>();
    const links = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      ids.set(path, new Set(await page.$$eval('[id]', (els) => els.map((e) => e.id))));
      for (const href of await page.$$eval('a[href]', (els) => els.map((a) => a.getAttribute('href')!)))
        if (!/^(https?:|mailto:|tel:)/.test(href)) links.add(href.startsWith('#') ? path + href : href);
    }
    const broken: string[] = [];
    for (const href of links) {
      const [file, hash] = href.split('#');
      const target = file || '/';
      if (!ids.has(target)) {
        const r = await request.get(target);
        if (!r.ok()) broken.push(`${href} -> HTTP ${r.status()}`);
        continue;
      }
      if (hash && !ids.get(target)!.has(hash)) broken.push(`${href} -> no #${hash}`);
    }
    expect(broken).toEqual([]);
    expect(links.size).toBeGreaterThan(40);
  });

  test('canonical, share tags and structured data on every page', async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const tags = await page.evaluate(() => ({
        canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
        ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content'),
        twitter: document.querySelector('meta[name="twitter:card"]')?.getAttribute('content'),
        title: document.title,
        jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent || ''),
      }));
      expect(tags.canonical, path).toMatch(/^https?:\/\//);
      expect(tags.ogImage, path).toMatch(/\/assets\/images\/share\.jpg$/);
      expect(tags.twitter, path).toBe('summary_large_image');
      expect(tags.title.length, path).toBeGreaterThan(10);
      for (const j of tags.jsonld) expect(() => JSON.parse(j), path).not.toThrow();
      expect(tags.jsonld.join(''), path).not.toContain('LocalBusiness');
    }
  });

  test('sitemap and robots', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap.match(/<loc>/g)?.length).toBe(PAGES.length);
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap:');
  });

  test('unknown pages show the 404 page', async ({ page }) => {
    const r = await page.goto('/no-such-page');
    expect(r?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('not found');
  });
});
