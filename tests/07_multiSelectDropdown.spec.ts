import { test, expect, Locator } from "@playwright/test";

test('Multi select dropdown', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // 1. Select option from the dropdown (4 ways)
    //await page.locator('#colors').selectOption(['Red', 'Blue', 'Green']); //visible text
    //await page.locator('#colors').selectOption(['red', 'blue', 'green']); // by value attribute
    //await page.locator('#colors').selectOption([{label:'Red'}, {label:'Blue'}, {label:'Yellow'}]); //by label
    await page.locator('#colors').selectOption([{index: 1}, {index: 3}, {index: 5}]); //by index

    //2. check number of options present in the dropdown
    const allOptions = page.locator('select#colors>option');
    await expect(allOptions).toHaveCount(7);

    //3. check an option present in the dropdown.
    const optionsText:string[] = (await allOptions.allTextContents()).map(text => text.trim());
    console.log(optionsText);

    //4. Printing options from dropdown
    for(const option of optionsText){
        console.log(option);
    }

    await page.waitForTimeout(5000);
})