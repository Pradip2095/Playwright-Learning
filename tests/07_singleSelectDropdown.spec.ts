
import { test, expect, Locator } from "@playwright/test";

test('single select dropdown', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // 1. Select option from the dropdown (4 ways)
    //await page.locator('select#country').selectOption('India'); //by visible text
    await page.locator('#country').selectOption({value: 'uk'}); //by using value attribute
    //await page.locator('#country').selectOption({label: 'Canada'}); //by using label
    //await page.locator('#country').selectOption({index: 4}); //by using index


    //2. check number of options present in the dropdown
    const allOptions: Locator = page.locator('select#country>option');
    await expect(allOptions).toHaveCount(10);

    //3. check an option present in the dropdown.
    const optionTexts: string[] = (await allOptions.allTextContents()).map((text) => text.trim());
    console.log(optionTexts)
    expect(optionTexts).toContain('Japan'); //check if the array contains 'Japan'

    //4. Printing options from dropdown
    for (const option of optionTexts) {
        console.log(option);
    }


    await page.waitForTimeout(3000);
})