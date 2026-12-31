
import { expect, test } from "@playwright/test";

test("traceviwer Demo", async ({ page }) => {

    await page.goto("https://www.demoblaze.com/");
    await page.locator("#login2").click();
    await page.waitForTimeout(8000);
    await page.locator("#loginusername").fill("pradip@123");
    await page.locator("#loginpassword").fill("admin@123");
    await page.getByRole('button', {name: 'Log in'}).click();
    
})