import { expect, test, type Page } from '@playwright/test';
import { CATEGORIES } from '../data/services';

// The booking form is only tested up to the review screen. Nothing is ever sent.
test.describe('booking form and features', () => {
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
    await expect(page.locator('#planner-quote')).toHaveText('Book a CCTV service');
    await page.getByLabel('I already have cameras or a recorder').check();
    await page.locator('#planner-quote').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('security/upgrades');
    await expect(form(page).locator('select[name=property]')).toHaveValue('Apartment');
    await expect(form(page).locator('[name=details]')).toHaveValue('I already have cameras or a recorder.');
  });

  test('every service page: same sections, three highlights, all cards and FAQs', async ({ page }) => {
    const extra: Record<string, string[]> = { renovation: ['projects'], cctv: ['benefits', 'spaces', 'planner'] };
    for (const c of CATEGORIES) {
      await page.goto('/' + c.slug);
      const order = await page.locator('main > section, main > div > section').evaluateAll((s) => s.map((x) => x.id));
      expect(order, c.slug).toEqual(['top', 'details', 'services', ...(extra[c.slug] ?? []), 'process', 'book', 'faq', 'more']);
      await expect(page.locator('#services article'), c.slug).toHaveCount(c.items.length);
      await expect(page.locator('#answers details'), c.slug).toHaveCount(c.faq.length);
      await expect(page.locator('#more a[href="/' + c.slug + '"]'), 'the photo cards show other services').toHaveCount(1);
      for (const point of c.highlights) await expect(page.locator('main').getByText(point.title, { exact: true }).first()).toBeVisible();
    }
  });

  test('CCTV page: call link, service cards and photo dots', async ({ page }) => {
    await page.goto('/cctv');
    await expect(page.locator('#top').getByRole('link', { name: 'Call now' })).toHaveAttribute('href', 'tel:+971552500497');

    await page.locator('[data-quote="security/maintenance"]').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('security/maintenance');
    await page.keyboard.press('Escape');

    // The dots and arrows move the photos, and the last dot is reachable.
    const dots = page.locator('#spaces').getByRole('button', { name: /^Go to photo/ });
    await expect(dots.first()).toHaveAttribute('aria-current', 'true');
    await page.locator('#spaces').getByRole('button', { name: 'Next photo' }).click();
    await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
    await dots.last().click();
    await expect(dots.last()).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('#spaces').getByRole('button', { name: 'Next photo' })).toBeDisabled();
  });

  test('Booking page opens the form with the chosen service', async ({ page }) => {
    await page.goto('/get-a-quote');
    // On phones the form comes right after the banner and its three points, and only once.
    await expect(page.locator('#quick-start')).toHaveCount(1);
    const y = (selector: string) => page.locator(selector).evaluate((el) => el.getBoundingClientRect().top);
    expect(await y('#start')).toBeGreaterThan(await y('#top'));
    expect(await y('#start')).toBeLessThan(await y('#choose'));
    await expect(page.locator('#prepare').getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', 'https://wa.me/971552500497');
    await page.locator('#choose [data-quote=security]').click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('security');
  });

  test('home page: order, reviews hidden, cards, CCTV tab, room finder, quick form', async ({ page }) => {
    await page.goto('/');
    expect(await page.$$eval('main > section', (s) => s.map((x) => x.id))).toEqual(['top', 'services', 'reviews', 'rooms', 'projects', 'process', 'book', 'faq']);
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
    await page.locator('dialog[aria-labelledby=detail-title]').getByRole('button', { name: 'Book now' }).click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('cooling');
    await page.keyboard.press('Escape');

    await page.locator('.room-tab[data-room="1"]').click();
    await page.locator('.job-link').nth(2).click();
    await page.locator('dialog[aria-labelledby=detail-title]').getByRole('button', { name: 'Book now' }).click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('renovation/bathroom');
    await expect(form(page).locator('[name=details]')).toHaveValue(/Bathroom/);
    await page.keyboard.press('Escape');

    await page.locator('#quick-job').selectOption('cleaning/deep');
    await page.locator('#quick-area').fill('JLT');
    await page.getByRole('button', { name: 'Continue to booking' }).click();
    await expect(form(page).locator('select[name=service]')).toHaveValue('cleaning/deep');
    await expect(form(page).locator('[name=area]')).toHaveValue('JLT');
  });

  test('photo banner: on the contact page, and on the home page only on larger screens', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('#book').getByRole('link')).toHaveAttribute('href', '/repair-list');
    await page.locator('#book').getByRole('button', { name: 'Book now' }).click();
    await expect(form(page).locator('select[name=service]')).toBeVisible();

    await page.goto('/');
    await expect(page.locator('#book')).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator('#book').getByRole('link')).toHaveAttribute('href', 'https://wa.me/971552500497');
  });

  test('every service page has its own banner and photo, with that service chosen', async ({ page }) => {
    const photos = new Set<string>();
    for (const c of CATEGORIES) {
      await page.goto('/' + c.slug);
      const banner = page.locator('#book');
      await expect(banner.getByRole('heading'), c.slug).toHaveText(c.cta.heading.join(' '));
      photos.add((await banner.locator('img').getAttribute('src'))!);
      await banner.getByRole('button', { name: `Book ${c.quoteWord} service` }).click();
      await expect(form(page).locator('select[name=service]'), c.slug).toHaveValue(c.key);
    }
    expect(photos.size, 'a different photo on each page').toBe(CATEGORIES.length);
  });

  test('FAQs page: every service question, topic links, and answers open', async ({ page }) => {
    await page.goto('/faq');
    for (const c of CATEGORIES) await expect(page.locator(`#${c.slug} summary`), c.slug).toHaveText(c.faq.map((f) => f.q));
    const questions = await page.locator('main summary').allTextContents();
    expect(new Set(questions).size, 'no question twice').toBe(questions.length);

    await page.getByRole('navigation', { name: 'FAQ topics' }).getByRole('link', { name: 'Plumbing' }).click();
    await expect(page.locator('#plumbing h2')).toBeInViewport();
    const item = page.locator('#plumbing details').first();
    await item.locator('summary').click();
    await expect(item.locator('p')).toBeVisible();
    for (const path of ['/', '/plumbing', '/contact', '/about']) {
      await page.goto(path);
      await expect(page.locator('#faq').getByRole('link', { name: 'See all FAQs' }), path).toHaveAttribute('href', '/faq');
    }
  });

  test('menu: the page behind stays still, and the backdrop or Escape closes it', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    const burger = page.locator('#burger');
    const bar = page.getByRole('navigation', { name: 'Quick contact' });
    const scrollY = () => page.evaluate(() => window.scrollY);
    await expect(bar).toBeVisible();

    for (const close of ['backdrop', 'Escape']) {
      await burger.click();
      await expect(page.locator('#navigation')).toBeVisible();
      await expect(bar).toBeHidden();
      await page.mouse.move(195, 800);
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(150);
      expect(await scrollY(), 'scrolled behind the menu').toBe(900);
      if (close === 'Escape') await page.keyboard.press('Escape');
      else await page.locator('#menu-backdrop').click({ position: { x: 195, y: 800 } });
      await expect(page.locator('#navigation')).toBeHidden();
      await expect(burger).toBeFocused();
      await expect(bar).toBeVisible();
    }
    await page.mouse.wheel(0, 300);
    await expect.poll(scrollY, 'scrolling works again').toBeGreaterThan(900);
  });

  test('floating WhatsApp button: link, on screen, above the contact bar, clear of the footer links', async ({ page }) => {
    await page.goto('/');
    const widget = page.locator('#whatsapp-widget');
    await expect(widget).toHaveAttribute('href', 'https://wa.me/971552500497');
    await expect(widget).toBeInViewport({ ratio: 1 });
    const bar = page.getByRole('navigation', { name: 'Quick contact' });
    const box = (await widget.boundingBox())!;
    if (await bar.isVisible()) expect(box.y + box.height).toBeLessThanOrEqual((await bar.boundingBox())!.y);
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    const last = (await page.locator('footer').getByRole('link', { name: 'Back to top' }).boundingBox())!;
    expect(last.y + last.height).toBeLessThanOrEqual((await widget.boundingBox())!.y);
  });

  test('quick contact bar: links, size, hidden behind dialogs, footer stays clear', async ({ page }) => {
    await page.goto('/contact');
    const bar = page.getByRole('navigation', { name: 'Quick contact' });
    const links = bar.getByRole('link');
    await expect(links).toHaveText(['WhatsApp', 'Call']);
    await expect(links.nth(0)).toHaveAttribute('href', 'https://wa.me/971552500497');
    await expect(links.nth(1)).toHaveAttribute('href', 'tel:+971552500497');
    const [a, b] = [await links.nth(0).boundingBox(), await links.nth(1).boundingBox()];
    expect(a!.height).toBeGreaterThanOrEqual(48);
    expect(Math.abs(a!.width - b!.width)).toBeLessThan(1);

    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    const legal = await page.locator('footer a').last().boundingBox();
    expect(legal!.y + legal!.height).toBeLessThanOrEqual((await bar.boundingBox())!.y);

    await page.locator('#mast').getByRole('button', { name: 'Book now' }).click();
    await expect(bar).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(bar).toBeVisible();
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(bar).toBeHidden();
  });

  test('chip rows fade until the end, and the chosen room is scrolled into view', async ({ page }) => {
    await page.goto('/');
    const chips = page.getByRole('navigation', { name: 'All services' }).locator('.swipe-row');
    const mask = () => chips.evaluate((el) => getComputedStyle(el).maskImage);
    expect(await mask()).toContain('gradient');
    await chips.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: 'instant' }));
    await expect.poll(mask).toBe('none');

    // Pick the last room on the plan: its tab comes into view and the page doesn't jump.
    await page.locator('.pin[data-room="4"]').scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    await page.locator('.pin[data-room="4"]').click();
    await expect.poll(() => page.locator('.room-tab[data-room="4"]').evaluate((t) => Math.round(t.getBoundingClientRect().right))).toBeLessThanOrEqual(390);
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
  });

  test('room finder: the height stays the same for every room, and no label covers another pin', async ({ page }) => {
    await page.goto('/');
    const heights = new Set<number>();
    for (const room of [0, 1, 2, 3, 4]) {
      await page.locator(`.pin[data-room="${room}"]`).click();
      await expect(page.locator('.job-link').first()).toHaveAttribute('data-example', `${room}-0`);
      heights.add(Math.round((await page.locator('#rooms').boundingBox())!.height));
      const label = (await page.locator(`.pin[data-room="${room}"] > span`).boundingBox())!;
      for (const other of [0, 1, 2, 3, 4].filter((n) => n !== room)) {
        const pin = (await page.locator(`.pin[data-room="${other}"]`).boundingBox())!;
        const apart = label.x >= pin.x + pin.width || label.x + label.width <= pin.x || label.y >= pin.y + pin.height || label.y + label.height <= pin.y;
        expect(apart, `label of room ${room} covers pin ${other}`).toBe(true);
      }
    }
    expect([...heights]).toHaveLength(1);
  });

  test('quote popup: "Review request" stays in view and never covers a field with an error', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 640 });
      await page.goto('/');
      await page.locator('#mast').getByRole('button', { name: 'Book now' }).click();
      const button = page.getByRole('button', { name: 'Review request' });
      await expect(button).toBeInViewport({ ratio: 1 });
      const values: Record<string, string> = { service: 'plumbing', property: 'Villa', area: 'JLT', details: 'Leaking tap', customer: 'Test', phone: '12345' };
      for (const name of [...Object.keys(values), 'phone']) {
        await button.click();
        const field = form(page).locator(`[name=${name}]`);
        await expect(field, 'the first empty or wrong field is focused').toBeFocused();
        await page.waitForTimeout(100);
        const f = await field.boundingBox();
        const bar = await page.locator('.sheet-action').boundingBox();
        expect(f!.y + f!.height, `${name} at ${width}px`).toBeLessThanOrEqual(bar!.y);
        expect(f!.y, `${name} at ${width}px`).toBeGreaterThanOrEqual(0);
        if (['service', 'property'].includes(name)) await field.selectOption(values[name]);
        else await field.fill(values[name]);
      }
      await form(page).locator('[name=phone]').fill('050 123 4567');
      await button.click();
      await expect(page.locator('#review')).toBeVisible();
    }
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

  test('menu highlights the part of the home page in view', async ({ page }) => {
    await page.setViewportSize({ width: 1320, height: 900 });
    await page.goto('/');
    const nav = page.locator('#navigation');
    await expect(nav.locator('[aria-current]')).toHaveText('Home');
    for (const [id, label] of [['services', 'Services'], ['rooms', 'Find by room'], ['projects', 'Projects'], ['process', 'How it works'], ['faq', 'FAQs']]) {
      await page.evaluate((i) => document.getElementById(i)!.scrollIntoView({ behavior: 'instant' }), id);
      await expect(nav.locator(':scope > [aria-current], #services-toggle[aria-current]')).toHaveText(label);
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
    for (const part of ['#top', '#contact-cards', 'footer']) await expect(page.locator(part).getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', 'https://wa.me/971552500497');
    await expect(page.locator('footer').getByRole('link', { name: '+971 55 250 0497' })).toHaveAttribute('href', 'tel:+971552500497');
    await expect(page.getByRole('link', { name: 'Call now' })).toHaveAttribute('href', 'tel:+971552500497');
    await expect(page.locator('#contact-cards')).toContainText('+971 55 250 0497');
  });
});
