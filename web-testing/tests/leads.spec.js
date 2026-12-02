const { test, expect } = require('@playwright/test');

test.describe('Lead Desk dashboard', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });

  test('renders dashboard summary and seeded leads', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Pipeline overview' })).toBeVisible();
    await expect(page.getByText('Alex Morgan')).toBeVisible();
    await expect(page.locator('#total-count')).toHaveText('3');
  });

  test('filters leads by contact or company', async ({ page }) => {
    await page.getByRole('searchbox', { name: 'Search leads' }).fill('Vertex');
    await expect(page.getByText('Priya Shah')).toBeVisible();
    await expect(page.getByText('Alex Morgan')).toBeHidden();
  });

  test('shows an empty state when no lead matches', async ({ page }) => {
    await page.getByRole('searchbox', { name: 'Search leads' }).fill('no-such-contact');
    await expect(page.getByText('No leads match your search.')).toBeVisible();
  });

  test('validates required fields and email format', async ({ page }) => {
    await page.getByRole('button', { name: 'Add lead' }).click();
    await page.getByLabel('Full name').fill('Taylor Reed');
    await page.getByLabel('Work email').fill('not-an-email');
    await page.getByRole('button', { name: 'Save lead' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('creates a lead and updates the dashboard count', async ({ page }) => {
    await page.getByRole('button', { name: 'Add lead' }).click();
    await page.getByLabel('Full name').fill('Taylor Reed');
    await page.getByLabel('Work email').fill('taylor@example.com');
    await page.getByLabel('Company').fill('Acme Analytics');
    await page.getByRole('button', { name: 'Save lead' }).click();
    await expect(page.getByText('Taylor Reed')).toBeVisible();
    await expect(page.locator('#total-count')).toHaveText('4');
    await expect(page.getByRole('status')).toHaveText('Lead added. It is now at the top of the list.');
  });

  test('closes the add lead dialog with Cancel', async ({ page }) => {
    await page.getByRole('button', { name: 'Add lead' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});
