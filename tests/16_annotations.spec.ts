import { test, expect } from "@playwright/test";

/*
1. only
2. skip
3. fail
4. fixme
5. slow
*/

// test.only("Only Demo", async ({ page }) => {
//     await page.goto("https://www.google.com/");
//     await expect(page).toHaveTitle("Google");
// })


test.skip("Skip Demo", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})


test.fail("Fail Demo", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

test.fixme("Fixme Demo", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

test("Slow Demo", async ({ page }) => {
    test.slow(); // triple the default timeout
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})