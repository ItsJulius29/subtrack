import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('loads the dashboard with seeded subscriptions and summary cards', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'SubTrack' })).toBeVisible()
  await expect(page.getByText('Netflix')).toBeVisible()
  await expect(page.getByText('Estimated monthly spend')).toBeVisible()
})

test('has no detectable accessibility violations', async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('adds a new subscription end to end', async ({ page }) => {
  await page.getByRole('button', { name: '+ Add subscription' }).click()

  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Name', { exact: true }).fill('Amazon Prime')
  await dialog.getByLabel('Cost', { exact: true }).fill('15')
  await dialog.getByRole('button', { name: 'Add', exact: true }).click()

  await expect(dialog).not.toBeVisible()
  await expect(page.getByText('Amazon Prime')).toBeVisible()
})

test('filters subscriptions by search text', async ({ page }) => {
  await page.getByPlaceholder('Search subscription…').fill('spotify')
  await expect(page.getByText('Spotify')).toBeVisible()
  await expect(page.getByText('Netflix')).not.toBeVisible()
})

test('deletes a subscription after confirming', async ({ page }) => {
  page.on('dialog', (dialog) => dialog.accept())

  const card = page.locator('li', { hasText: 'Netflix' })
  await card.getByRole('button', { name: 'Delete' }).click()

  await expect(page.getByText('Netflix')).not.toBeVisible()
})
