import { test, expect, Locator } from "@playwright/test";


test('filter rows from dropdow', async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    const table: Locator = page.locator("table tbody");
    await expect(table).toBeVisible();

    const dropdown: Locator = page.locator("select[aria-controls='example']");
    await expect(dropdown).toBeVisible();

    await dropdown.selectOption("25");

    await page.waitForTimeout(2000);
    //Approach-1
    const rows = await page.locator("#example tbody tr").all();
    expect(rows.length).toBe(25);

    //Approach-2
    const rows2 = table.locator("tr");
    await expect(rows2).toHaveCount(25);


})