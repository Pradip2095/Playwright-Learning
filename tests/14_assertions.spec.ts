
import { test, expect } from "@playwright/test";

test('Assertions Hard and Soft Assert', async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");

    //Hard Assertion
    /*await expect(page).toHaveTitle("Demo Web Shop2"); //failed
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();*/

    //Soft Assertion
    await expect.soft(page).toHaveTitle("Demo Web Shop2"); //failed
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");
    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(logo).toBeVisible();


})