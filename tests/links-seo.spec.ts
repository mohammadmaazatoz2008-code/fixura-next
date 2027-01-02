import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { CATEGORIES } from '../data/services';
import { CONTACT, DRAFT_PAGES, GOOGLE_PROFILE_URL, GOOGLE_REVIEW_URL, SOCIAL } from '../data/site';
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
        robots: document.querySelector('meta[name=robots]')?.getAttribute('content'),
        twitter: document.querySelector('meta[name="twitter:card"]')?.getAttribute('content'),
        title: document.title,
        jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent || ''),
      }));
      if (DRAFT_PAGES.includes(path)) expect(tags.robots, path).toContain('noindex');
      else {
        expect(tags.canonical, path).toMatch(/^https?:\/\//);
        expect(tags.robots ?? '', path).not.toContain('noindex');
      }
      expect(tags.ogImage, path).toMatch(/\/assets\/images\/share\.jpg$/);
      expect(tags.twitter, path).toBe('summary_large_image');
      expect(tags.title.length, path).toBeGreaterThan(10);
      for (const j of tags.jsonld) expect(() => JSON.parse(j), path).not.toThrow();
      expect(tags.jsonld.join(''), path).not.toContain('LocalBusiness');
    }
  });

  test('titles, descriptions, headings, images and language tags', async ({ page, request }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const d = await page.evaluate(() => {
        const all = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
        return {
          title: document.title,
          description: document.querySelector('meta[name=description]')?.getAttribute('content') ?? '',
          h1: all.filter((n) => n === 1).length,
          skips: all.filter((n, i) => i > 0 && n > all[i - 1] + 1).length,
          noAlt: document.querySelectorAll('img:not([alt])').length,
          lang: document.documentElement.lang,
          hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => l.getAttribute('hreflang')),
        };
      });
      const draft = DRAFT_PAGES.includes(path);
      expect(d.h1, path).toBe(1);
      expect(d.skips, path + ' skips a heading level').toBe(0);
      expect(d.noAlt, path + ' has images with no alt attribute').toBe(0);
      expect(d.lang, path).toBe('en-AE');
      if (!draft) {
        // Google cuts titles near 60 characters and descriptions near 160.
        expect(d.title.length, path + ' title ' + d.title.length).toBeGreaterThanOrEqual(50);
        expect(d.title.length, path + ' title ' + d.title.length).toBeLessThanOrEqual(60);
        expect(d.description.length, path + ' description ' + d.description.length).toBeGreaterThanOrEqual(140);
        expect(d.description.length, path + ' description ' + d.description.length).toBeLessThanOrEqual(160);
        expect(d.hreflang.sort(), path).toEqual(['en-AE', 'x-default']);
      }
    }
    await page.goto('/');
    const ld = await page.$$eval('script[type="application/ld+json"]', (els) => els.map((e) => e.textContent || '').join(''));
    expect(ld).toContain('"Organization"');
    expect(ld).toContain(CONTACT.phone);
    expect((await request.get('/manifest.webmanifest')).ok()).toBe(true);
    expect((await request.get('/apple-icon.png')).ok()).toBe(true);
  });

  test('page titles and descriptions are all different', async ({ page }) => {
    const seen = new Map<string, string>();
    for (const path of PAGES.filter((p) => !DRAFT_PAGES.includes(p))) {
      await page.goto(path);
      const t = await page.title();
      const d = (await page.locator('meta[name=description]').getAttribute('content')) ?? '';
      for (const v of [t, d]) {
        expect(seen.get(v), path + ' repeats the text of ' + seen.get(v)).toBeUndefined();
        seen.set(v, path);
      }
    }
  });

  test('service headings use the service name, and photo files are named for what they show', async ({ page }) => {
    for (const path of PAGES.filter((p) => CATEGORIES.some((c) => '/' + c.slug === p))) {
      const c = CATEGORIES.find((x) => '/' + x.slug === path)!;
      await page.goto(path);
      const word = c.name.replace(/ services$/i, '').split(' ')[0].toLowerCase();
      const h2 = (await page.locator('main h2').allInnerTexts()).join(' | ').toLowerCase();
      expect(h2, path + ' has no H2 with "' + word + '"').toContain(word);
      expect(await page.locator('#faq h2').innerText(), path).toMatch(/questions/i);
    }
    const vague = readdirSync('public/assets/images').filter((f) => f.endsWith('.webp') && !f.includes('-'));
    expect(vague, 'photo files with a one-word name').toEqual([]);
  });

  test('social, Google profile and review links show only when they are set', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Fixura on the web' });
    await expect(nav).toHaveCount(SOCIAL.length || GOOGLE_REVIEW_URL ? 1 : 0);
    if (nav) for (const s of SOCIAL) await expect(nav.getByRole('link', { name: s.name })).toHaveAttribute('href', s.url);
    if (GOOGLE_REVIEW_URL) await expect(nav.getByRole('link', { name: 'Review us on Google' })).toHaveAttribute('href', GOOGLE_REVIEW_URL);
    const ld = await page.$$eval('script[type="application/ld+json"]', (els) => els.map((e) => e.textContent || '').join(''));
    for (const url of [...SOCIAL.map((s) => s.url), GOOGLE_PROFILE_URL].filter(Boolean)) expect(ld).toContain(url);
    if (!SOCIAL.length && !GOOGLE_PROFILE_URL) expect(ld).not.toContain('sameAs');
  });

  test('sitemap and robots', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap.match(/<loc>/g)?.length).toBe(PAGES.length - DRAFT_PAGES.length);
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap:');
  });

  test('blank contact details are hidden', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('main')).not.toContainText('Coming soon');
    await expect(page.locator('main')).toContainText('Not sure which service you need?');
    await expect(page.locator('#contact-cards article')).toHaveCount([CONTACT.whatsapp, CONTACT.phone, CONTACT.email, CONTACT.address].filter(Boolean).length);
    await expect(page.locator('#contact-hours')).toHaveCount(CONTACT.hours ? 1 : 0);
  });

  test('unknown pages show the 404 page', async ({ page }) => {
    const r = await page.goto('/no-such-page');
    expect(r?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('not found');
  });
});
