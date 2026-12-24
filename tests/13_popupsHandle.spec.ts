import { test, expect } from "@playwright/test";

test("Handle Popups", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    //2 statements should execute parallely
    // await page.waitForEvent('popup');
    // await page.locator("#PopUp").click();

    await Promise.all([page.waitForEvent('popup'), page.locator("#PopUp").click()]);

    const allPopupWindows = context.pages();
    console.log("Number of poupup present: ", allPopupWindows.length);


    await page.waitForTimeout(3000);

})