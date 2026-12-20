import { test, expect, Locator } from "@playwright/test";

test('Duplicated dropdown options', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const allOptions: Locator = page.locator('#animals>option'); //No Duplicate options
    //const allOptions:Locator = page.locator('#colors>option'); //Duplicate dropdown options

    const optionsText: string[] = (await allOptions.allTextContents()).map(text => text.trim());

    const myset = new Set<string>();    //Set = duplicate not allowed
    const duplicateList: string[] = []; // array = duplicated allowed

    for (const option of optionsText) {
        if (myset.has(option)) {
            duplicateList.push(option);
        } else {
            myset.add(option);
        }
    }

    if (duplicateList.length > 0) {
        console.log("Duplicate options found", duplicateList);
    } else {
        console.log("No Duplicate options");
    }

    await page.waitForTimeout(3000);
})