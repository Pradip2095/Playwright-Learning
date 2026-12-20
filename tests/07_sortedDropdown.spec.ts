import { test, expect, Locator } from "@playwright/test";

test('Sort dropdown options', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //sort dropdown 
    const allOptions:Locator = page.locator('#animals>option'); //sorted dropdown
    //const allOptions:Locator = page.locator('#colors>option'); //not sorted dropdown
    //await expect(allOptions).toHaveCount(10);

    const textOptions:string[] = (await allOptions.allTextContents()).map(text => text.trim());
    console.log(textOptions);

    const originalList:string[] = [...textOptions];
    const sortedList:string[] = [...textOptions.sort()];

    await expect(originalList).toEqual(sortedList);



    await page.waitForTimeout(5000);
})