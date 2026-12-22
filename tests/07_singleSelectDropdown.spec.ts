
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


test('Dropdown practice test', async ({ page }) => {

    //1. Navigate to webpage
    await page.goto("https://bstackdemo.com/");

    //2. Interact with the order by dropdown
    const dropdown: Locator = page.locator("div.sort>select");
    await expect(dropdown).toBeVisible();
    await expect(dropdown).toBeEnabled();
    await dropdown.selectOption('Lowest to highest');


    //3.Retrive and print product information
    const allPrices: Locator = page.locator('div.val>b');
    const allProdName: Locator = page.locator("p.shelf-item__title");

    await expect(allPrices.first()).toBeVisible();
    const allProdPricesCount = await allPrices.count();

    await expect(allProdName.first()).toBeVisible();
    const allProdNamesCount = await allProdName.count();

    expect(allProdPricesCount).toEqual(allProdNamesCount);

    const productPriceText: string[] = await allPrices.allTextContents();
    const productNameText: string[] = await allProdName.allTextContents();
    console.log(productNameText);
    console.log(productPriceText);

    for(const i in productNameText){
        console.log(productNameText[i], " = ", productPriceText[i]);
    }


    //4. Identify and print the lowest priced product
    console.log("Lowest Price Product: ", await allProdName.first().textContent(), " = " , await allPrices.first().textContent());

    //5. In=dentify and pring highest priced product
    console.log("Highest Price Product: ", await allProdName.last().textContent(), " = " , await allPrices.last().textContent());

    await page.waitForTimeout(5000);
})