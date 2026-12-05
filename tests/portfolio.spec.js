const { test, expect } = require('@playwright/test');

const valid = { name: 'Test <Person> & Co', email: 'test@example.com', message: 'A synthetic portfolio inquiry.' };

const invalidFields = [
  ['non-string name', { name: 42 }],
  ['blank message', { message: '  \n ' }],
  ['invalid email', { email: 'no-at-sign' }],
  ['long name', { name: 'a'.repeat(101) }],
  ['long email', { email: `${'a'.repeat(246)}@test.com` }],
  ['long message', { message: 'a'.repeat(3001) }],
];
for (const [label, fields] of invalidFields) {
  test(`contact rejects ${label}`, async ({ request }) => {
    const result = await request.post('/api/contact', { data: { ...valid, ...fields } });
    expect(result.status()).toBe(400);
    expect((await result.json()).error).toBeTruthy();
  });
}

test('contact rejects malformed and non-object JSON', async ({ request }) => {
  for (const data of ['{', 'null', '[]']) {
    const result = await request.post('/api/contact', { data, headers: { 'Content-Type': 'application/json' } });
    expect(result.status()).toBe(400);
  }
});

test('contact accepts trimmed fields at the message limit', async ({ request }) => {
  const result = await request.post('/api/contact', { data: {
    name: ` ${valid.name} `, email: ` ${valid.email} `, message: ` ${'a'.repeat(3000)} `,
  } });
  expect(result.ok()).toBe(true);
  expect((await result.json()).success).toBe(true);
});

for (const message of ['Mock delivery failure', 'Mock provider refusal']) {
  test(`contact reports ${message.toLowerCase()} without provider details`, async ({ request }) => {
    const result = await request.post('/api/contact', { data: { ...valid, message } });
    expect(result.status()).toBe(502);
    expect((await result.json()).error).not.toContain(message);
  });
}

test('contact form exposes limits, announces errors, retains input, and clears on success', async ({ page }) => {
  await page.goto('/#contact');
  await expect(page.getByLabel('Name', { exact: true })).toHaveAttribute('maxlength', '100');
  await expect(page.getByLabel('Email', { exact: true })).toHaveAttribute('maxlength', '254');
  await expect(page.getByLabel('Message', { exact: true })).toHaveAttribute('maxlength', '3000');
  await page.getByLabel('Name', { exact: true }).fill(valid.name);
  await page.getByLabel('Email', { exact: true }).fill(valid.email);
  const message = page.getByLabel('Message', { exact: true });
  await message.fill('Mock delivery failure');
  await page.getByRole('button', { name: 'Send Message' }).press('Enter');
  await expect(page.getByRole('status')).toContainText('Failed to send');
  await expect(message).toHaveValue('Mock delivery failure');
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue(valid.name);
  await expect(page.getByLabel('Email', { exact: true })).toHaveValue(valid.email);
  await message.fill(valid.message);
  await page.getByRole('button', { name: 'Send Message' }).press('Enter');
  await expect(page.getByRole('status')).toContainText('Your message has been sent');
  await expect(message).toHaveValue('');
});

test('mobile disclosure supports keyboard navigation and moves focus to the selected section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menu', exact: true });
  await toggle.focus();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Projects', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await page.getByRole('link', { name: 'Projects', exact: true }).press('Enter');
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects')).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('contact focuses an invalid field without submitting it', async ({ page }) => {
  await page.goto('/#contact');
  const requests = [];
  page.on('request', request => {
    if (request.url().endsWith('/api/contact')) requests.push(request);
  });
  const name = page.getByLabel('Name', { exact: true });
  await name.fill('   ');
  await page.getByLabel('Email', { exact: true }).fill(valid.email);
  await page.getByLabel('Message', { exact: true }).fill(valid.message);
  await page.getByRole('button', { name: 'Send Message' }).press('Enter');
  await expect(page.getByRole('status')).toContainText('Name is required');
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription('Name is required.');
  expect(requests).toHaveLength(0);
});

async function expectStaticContent(page) {
  await page.goto('/#projects');
  await expect(page.getByRole('heading', { name: 'Work index' })).toBeVisible();
  await expect(page.getByRole('article', { name: 'Agentic RAG System' }).getByText(/FAISS and BM25/)).toBeVisible();
  await expect(page.getByText(/CGPA 8\.1 \/ 10/)).toBeVisible();
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('project notes and candidate facts are visible by default', async ({ page }) => {
    await expectStaticContent(page);
    await expect(page.getByRole('link', { name: 'Projects', exact: true })).toHaveAttribute('href', '#projects');
  });
  test('mobile links work and direct email replaces the unavailable form', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send Message' })).toBeHidden();
  });
});

test('sections remain visible without IntersectionObserver', async ({ page }) => {
  await page.addInitScript(() => { window.IntersectionObserver = undefined; });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await expectStaticContent(page);
  expect(errors).toEqual([]);
});

test('reduced motion disables animation and smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expectStaticContent(page);
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.locator('.cursor-glow')).toHaveCount(0);
});

test('project case studies link to the original repositories', async ({ page }) => {
  await page.goto('/#projects');
  const links = page.locator('#projects').getByRole('link', { name: /GitHub/ });
  await expect(links).toHaveCount(3);
  await expect(links.nth(0)).toHaveAttribute('href', 'https://github.com/PiyushRw/agentic-rag');
  await expect(links.nth(1)).toHaveAttribute('href', 'https://github.com/PiyushRw/Smart_File_Manager');
  await expect(links.nth(2)).toHaveAttribute('href', 'https://github.com/PiyushRw/AI-driven-network-monitor');
  await expect(page.locator('#projects')).not.toContainText('95% accuracy');
});

for (const width of [320, 390, 768, 1440]) {
  test(`portfolio fits ${width}px and loads its illustration`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const illustration = page.locator('#about img');
    await illustration.scrollIntoViewIfNeeded();
    await expect.poll(() => illustration.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    for (const locator of await page.locator('.masthead, .work-index, .case-note, .contact-grid').all()) {
      expect(await locator.evaluate(element => element.scrollWidth)).toBeLessThanOrEqual(
        await locator.evaluate(element => element.clientWidth + 1),
      );
    }
    expect(errors).toEqual([]);
  });
}
