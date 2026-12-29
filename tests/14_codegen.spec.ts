import { test, expect } from "@playwright/test";

test("Codegen Test", async ({ page }) => {

    await page.goto('https://playwright.dev/');
    await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toBeVisible();
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page.locator('h1')).toContainText('Installation');
});
