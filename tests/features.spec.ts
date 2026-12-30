import { expect, test, type Page } from '@playwright/test';
import { CATEGORIES } from '../data/services';

// The quote form is only tested up to the review screen. Nothing is ever sent.
test.describe('quote form and features', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'phone', 'runs once, on a phone'));

  const form = (page: Page) => page.locator('#brief');
  const fill = async (page: Page, v: { property?: string; area?: string; details?: string; customer?: string; phone?: string }) => {
    if (v.property !== undefined) await form(page).locator('select[name=property]').selectOption(v.property);
    for (const k of ['area', 'details', 'customer', 'phone'] as const)
      if (v[k] !== undefined) await form(page).locator(`[name=${k}]`).fill(v[k]!);
  };
  const submit = (page: Page) => page.getByRole('button', { name: 'Review request' }).click();
  const good = { property: 'Villa', area: 'Al Barsha', details: 'Pipe burst under the kitchen sink.', customer: 'Test' };

  test('Emergency plumbing opens the form with "This is urgent" ticked', async ({ page }) => {
    await page.goto('/plumbing');
    await page.locator('[data-quote="plumbing/emergency"]').click();
    await expect(page.locator('#quote-dialog, dialog[aria-labelledby=form-title]')).toBeVisible();
    await expect(page.locator('#urgent')).toBeChecked();
    await expect(form(page).locator('select[name=service]')).toHaveValue('plumbing/emergency');
  });

  test('empty, wrong and correct details', async ({ page }) => {
    await page.goto('/plumbing');
    await page.locator('[data-quote="plumbing/emergency"]').click();

    // Empty: blocked
    await submit(page);
    await expect(page.locator('#review')).toBeHidden();
    const invalid = await form(page).evaluate((f: HTMLFormElement) => [...f.elements].filter((e) => (e as HTMLInputElement).willValidate && !(e as HTMLInputElement).checkValidity()).map((e) => (e as HTMLInputElement).name));
    expect(invalid).toEqual(expect.arrayContaining(['property', 'area', 'details', 'customer', 'phone']));

    // Wrong phone numbers: blocked with a UAE message
    for (const bad of ['12345', '0501234', '+44 7700 900123', '050-123-45678', 'abc0501234567']) {
      await fill(page, { ...good, phone: bad });
      await submit(page);
      await expect(page.locator('#review'), bad).toBeHidden();
      expect(await page.locator('#phone').evaluate((i: HTMLInputElement) => i.validationMessage), bad).toContain('UAE');
    }

    // A past date: blocked
    await fill(page, { ...good, phone: '0501234567' });
    await page.locator('#pref-date').fill('2020-01-01');
    await submit(page);
    await expect(page.locator('#review')).toBeHidden();

    // Correct UAE numbers in every format reach the review screen
    for (const [input, shown] of [
      ['0501234567', '+971 50 123 4567'],
      ['+971 50 123 4567', '+971 50 123 4567'],
      ['00971501234567', '+971 50 123 4567'],
      ['04 123 4567', '+971 4 123 4567'],
      ['971 4 123 4567', '+971 4 123 4567'],
    ]) {
      if (await page.locator('#review').isVisible()) await page.getByRole('button', { name: 'Edit request' }).click();
      const d = new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10);
      await fill(page, { ...good, phone: input });
      await page.locator('#pref-date').fill(d);
      await form(page).locator('select[name=time]').selectOption('Morning');
      await submit(page);
      await expect(page.locator('#review'), input).toBeVisible();
      await expect(page.locator('#message')).toContainText('Phone: ' + shown);
    }
    const msg = await page.locator('#message').textContent();
    expect(msg).toMatch(/^URGENT REQUEST/);
    expect(msg).toContain('Service: Emergency plumbing (Plumbing)');
    expect(msg).toContain('Urgent: Yes');
    expect(msg).toMatch(/Preferred date: \w{3}, \d+ \w{3} \d{4}/);
    expect(msg).toContain('Preferred time: Morning');
    await expect(page.locator('#review')).toContainText('attach photos');
    // Share links are prepared, never clicked.
    await expect(page.locator('#share-wa')).toHaveAttribute('href', /^https:\/\/wa\.me\/971552500497\?text=URGENT/);
    await expect(page.locator('#share-email')).toHaveAttribute('href', /^mailto:/);
  });

  test('card, menu and form use the same service names', async ({ page }) => {
    for (const c of CATEGORIES) {
      await page.goto('/' + c.slug);
      const options = await form(page).locator('select[name=service] option').evaluateAll((os) => os.map((o) => [(o as HTMLOptionElement).value, o.textContent]));
      const byValue = new Map(options as [string, string][]);
      for (const item of c.items) {
        await expect(page.locator(`#${item.id} h3`)).toHaveText(item.name);
        expect(byValue.get(`${c.key}/${item.id}`), item.name).toBe(item.name);
      }
      const menu = await page.locator(`#dropdown a[href^="/${c.slug}#"]:not([href$="#services"])`).allTextContents();
      expect(menu, c.slug).toEqual(c.items.slice(0, 5).map((i) => i.name));
    }
    expect(await page.locator('#dropdown').getByText(/baby/i).count()).toBe(0);
  });

  test('ticked repair-list jobs appear in the form', async ({ page }) => {
    await page.goto('/repair-list');
    await page.getByLabel('Fix a leaking tap').check();
    await page.getByLabel('Replace a light fitting').check();
    await expect(page.locator('#list-quote')).toContainText('2 jobs');
    await page.locator('#list-quote').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('other');
    await expect(form(page).locator('[name=details]')).toHaveValue('• Fix a leaking tap\n• Replace a light fitting');

    await page.goto('/repair-list');
    await page.getByLabel('Service the AC').check();
    await page.getByLabel('Clean AC filters').check();
    await page.locator('#list-quote').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('cooling');
  });

  test('CCTV planner carries the property, areas and existing system into the form', async ({ page }) => {
    await page.goto('/cctv');
    await page.locator('#planner').getByText('Villa', { exact: true }).click();
    await page.getByLabel('Pool area').check();
    await page.getByLabel('Main entrance').check();
    await page.locator('#planner-quote').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('security/new-installation');
    await expect(form(page).locator('select[name=property]')).toHaveValue('Villa');
    await expect(form(page).locator('[name=details]')).toHaveValue('Areas to cover:\n• Main entrance\n• Pool area');
    await page.keyboard.press('Escape');

    // Changing the property clears the areas; an existing system asks for an upgrade.
    await page.locator('#planner').getByText('Apartment', { exact: true }).click();
    await expect(page.locator('#planner-quote')).toHaveText('Get a CCTV quote');
    await page.getByLabel('I already have cameras or a recorder').check();
    await page.locator('#planner-quote').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('security/upgrades');
    await expect(form(page).locator('select[name=property]')).toHaveValue('Apartment');
    await expect(form(page).locator('[name=details]')).toHaveValue('I already have cameras or a recorder.');
  });

  test('Get a quote page opens the form with the chosen service', async ({ page }) => {
    await page.goto('/get-a-quote');
    await expect(page.locator('#prepare').getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', 'https://wa.me/971552500497');
    await page.locator('#choose [data-quote=security]').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('security');
  });

  test('home page: order, reviews hidden, cards, CCTV tab, room finder, quick form', async ({ page }) => {
    await page.goto('/');
    expect(await page.$$eval('main > section', (s) => s.map((x) => x.id))).toEqual(['top', 'services', 'reviews', 'rooms', 'projects', 'process', 'faq']);
    await expect(page.locator('#reviews')).toBeHidden();
    await expect(page.locator('#repair-list')).toHaveCount(0);
    await expect(page.locator('.service-card .arrow-link')).toHaveText(Array(4).fill('View service'));

    await page.locator('[data-filter=protect]').click();
    const bg = await page.locator('.cctv-feature [data-quote=security]').evaluate((b) => getComputedStyle(b).backgroundColor);
    expect(bg).toBe('rgb(255, 100, 46)');

    await page.locator('[data-filter=repair]').click();
    await page.locator('.service-card[data-detail=cooling]').click();
    await expect(page.locator('dialog[aria-labelledby=detail-title]')).toBeVisible();
    await expect(page.getByRole('link', { name: 'See all AC services' })).toHaveAttribute('href', '/ac-services');
    await page.locator('dialog[aria-labelledby=detail-title]').getByRole('button', { name: 'Get a quote' }).click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('cooling');
    await page.keyboard.press('Escape');

    await page.locator('.room-tab[data-room="1"]').click();
    await page.locator('.job-link').nth(2).click();
    await page.locator('dialog[aria-labelledby=detail-title]').getByRole('button', { name: 'Get a quote' }).click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('renovation/bathroom');
    await expect(form(page).locator('[name=details]')).toHaveValue(/Bathroom/);
    await page.keyboard.press('Escape');

    await page.locator('#quick-job').selectOption('cleaning/deep');
    await page.locator('#quick-area').fill('JLT');
    await page.getByRole('button', { name: 'Continue to quote' }).click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('cleaning/deep');
    await expect(form(page).locator('[name=area]')).toHaveValue('JLT');
  });

  test('menu: 5 links per category, then View all', async ({ page }) => {
    await page.setViewportSize({ width: 1320, height: 900 });
    await page.goto('/');
    const cols = await page.$$eval('#dropdown .grid > div', (cs) => cs.map((c) => ({ links: c.querySelectorAll('li a').length, all: c.querySelector('li:last-child a')?.textContent })));
    expect(cols).toHaveLength(10);
    for (const c of cols) {
      expect(c.links).toBeLessThanOrEqual(6);
      expect(c.all).toBe('View all');
    }
  });

  test('header is solid after scrolling, and on light pages from the top', async ({ page }) => {
    await page.goto('/plumbing');
    await page.mouse.wheel(0, 1500);
    await expect.poll(() => page.locator('#mast').evaluate((m) => getComputedStyle(m).backgroundColor)).toBe('rgb(250, 249, 246)');
    await page.goto('/about');
    await expect.poll(() => page.locator('#mast').evaluate((m) => getComputedStyle(m).backgroundColor)).toBe('rgb(250, 249, 246)');
  });

  test('contact page shows the phone and WhatsApp number', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', 'https://wa.me/971552500497');
    await expect(page.getByRole('link', { name: 'Call now' })).toHaveAttribute('href', 'tel:+971552500497');
    await expect(page.locator('#contact-cards')).toContainText('+971 55 250 0497');
    await expect(page.locator('#contact-cards')).toContainText('Coming soon');
  });
});
