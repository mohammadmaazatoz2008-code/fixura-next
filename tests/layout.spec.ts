import { expect, test } from '@playwright/test';
import { PAGES } from './pages';

// Every page, on phone, tablet and desktop: no sideways scrolling, no errors, no failed files,
// no duplicate ids, and (on phones and tablets) buttons and links at least 44px tall.
for (const path of [...PAGES, '/this-page-does-not-exist']) {
  test(`layout ${path}`, async ({ page }, info) => {
    const problems: string[] = [];
    page.on('pageerror', (e) => problems.push('JS error: ' + e.message));
    page.on('console', (m) => m.type() === 'error' && !(path === '/this-page-does-not-exist' && /status of 404/.test(m.text())) && problems.push('console: ' + m.text()));
    page.on('response', (r) => {
      const expected404 = path === '/this-page-does-not-exist' && r.url().endsWith(path);
      if (r.status() >= 400 && !expected404) problems.push(`HTTP ${r.status()} ${r.url()}`);
    });
    await page.goto(path);
    await page.waitForLoadState('networkidle');

    const result = await page.evaluate(() => {
      const ids: Record<string, number> = {};
      document.querySelectorAll('[id]').forEach((el) => (ids[el.id] = (ids[el.id] || 0) + 1));
      const small: string[] = [];
      for (const el of document.querySelectorAll<HTMLElement>('a, button, summary, select, input:not([type=checkbox]), textarea')) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || el.closest('[hidden], dialog:not([open])')) continue;
        if (getComputedStyle(el).display === 'inline' && el.closest('p')) continue; // links inside text
        if (el.matches('.pin, .arrow-link, nav[aria-label="Breadcrumb"] a')) continue; // enlarged tap area via ::before / padding
        if (r.height < 43.5) small.push(`${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(r.height)}px`);
      }
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        duplicates: Object.keys(ids).filter((k) => ids[k] > 1),
        small,
      };
    });

    expect(result.overflow, 'page scrolls sideways').toBeLessThanOrEqual(0);
    expect(result.duplicates, 'duplicate ids').toEqual([]);
    expect(problems, 'errors or failed files').toEqual([]);
    if (info.project.name !== 'desktop') expect(result.small, 'tap targets under 44px').toEqual([]);
  });
}
