const { test, expect } = require('@playwright/test');

test('the numbered work index is the first section after the masthead', async ({ page }) => {
  await page.goto('/');
  const main = page.getByRole('main');
  const index = main.getByRole('navigation', { name: 'Work index' });
  await expect(main.getByRole('heading', { level: 2 }).first()).toHaveText('Work index');
  await expect(index.getByRole('link')).toHaveText([
    /01.*Agentic RAG System/s, /02.*Smart File Manager/s, /03.*AI-Driven Network Monitor/s,
  ]);
});

test('keyboard readers can open an indexed note and continue to its source', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  const index = page.getByRole('navigation', { name: 'Work index' });
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const link = index.getByRole('link', { name: /Agentic RAG System/ });
  await expect(link).toBeFocused();
  await expect(link).not.toHaveCSS('outline-style', 'none');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#agentic-rag$/);
  const note = page.getByRole('article', { name: 'Agentic RAG System' });
  await expect(note).toBeFocused();
  await expect(note).not.toHaveCSS('outline-style', 'none');
  await expect(note.getByRole('heading', { name: 'Agentic RAG System' })).toBeInViewport();
  await page.keyboard.press('Tab');
  await expect(note.getByRole('link', { name: /GitHub/ })).toBeFocused();
});

test.describe('server-rendered notes', () => {
  test.use({ javaScriptEnabled: false });
  test('index links and engineering decisions remain readable without scripts', async ({ page }) => {
    await page.goto('/');
    const index = page.getByRole('navigation', { name: 'Work index' });
    await index.getByRole('link', { name: /Smart File Manager/ }).click();
    await expect(page).toHaveURL(/#smart-file-manager$/);
    for (const [name, text] of [
      ['Agentic RAG System', /FAISS and BM25/],
      ['Smart File Manager', /does not run semantic matching/],
      ['AI-Driven Network Monitor', /consecutive windows/],
    ]) {
      const note = page.getByRole('article', { name });
      await expect(note.getByText(text).first()).toBeVisible();
      await expect(note.getByRole('link', { name: /GitHub/ })).toBeVisible();
    }
  });
});
