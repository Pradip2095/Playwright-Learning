import { test, expect, Locator } from '@playwright/test';


test('xpath practice demo', async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    //1. Absolute Xpath
    const absolutelogo: Locator = page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    await expect(absolutelogo).toBeVisible();

    //2. Relative Xpath
    const relativelogo: Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(relativelogo).toBeVisible();


    //3. Contains() Method
    const products:Locator = page.locator("//h2//a[contains(@href,'computer')]");
    const productCount:number = await products.count();
    console.log("No of Products are: ", productCount);

    console.log(await products.allTextContents());
    console.log(await products.first().textContent());
    console.log(await products.last().textContent());

    const productsTitle = await products.allTextContents();
    for(const prodTitle of productsTitle){
        console.log("Product Title: ", prodTitle);
    }


    //4. starts-with() Method:
    const comps:Locator = page.locator("//h2//a[starts-with(@href,'/build')]");
    console.log(await comps.count());

    //5.text() Method:
    const text:Locator = page.locator("//a[text()='Register']");
    await expect(text).toBeVisible();

    //6. Last() Method:
    const lastElement = page.locator("//div[@class='column follow-us']//ul//li[last()]");
    console.log("Element of Last postion:", lastElement.textContent());

    //7.position() Method:
    const postionElement = page.locator("//div[@class='column follow-us']//ul//li[position()=3]");
    console.log("Element of 3rd Postion: ", postionElement.textContent());

})