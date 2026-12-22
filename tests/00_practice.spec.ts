import { test, expect, Locator } from '@playwright/test';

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