
import { test, expect } from "@playwright/test";
test('Auto Waiting Actions', async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");

    test.setTimeout(50000); //50sec, This is test specific timeout and this overrite on the global wait
    //Assertions : Auto wait works
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect(page.locator("[alt='Tricentis Demo Web Shop']")).toBeVisible({timeout: 10000});

    //Actions : Auto wait works
    await page.locator("#small-searchterms").fill("Laptop", {force:true}); // searchbox force action
    await page.locator(".search-box-button").click({force:true}); //clicking on search button


})