import { test, expect } from "@playwright/test";

//Test Data
const searchItems: string[] = ['laptop', 'gift card', 'smartphone', 'monitor'];

//using for of loop
/*for (const item of searchItems) {
    //console.log(product);
    test(`login test of ${item}`, async ({ page }) => {
        await page.goto("https://demowebshop.tricentis.com/login");
        await page.locator("[value='Search store']").fill(item);//fill the value in searchbox
        await page.locator(".button-1.search-box-button").click();  //click on search button
        await expect(page.locator("h2 a").nth(0)).toContainText(item, { ignoreCase: true }); //check result contains text
    })
}*/


//using forEach() function
/*searchItems.forEach((item) => {
    test(`login test of ${item}`, async ({ page }) => {
        await page.goto("https://demowebshop.tricentis.com/login");
        await page.locator("[value='Search store']").fill(item);//fill the value in searchbox
        await page.locator(".button-1.search-box-button").click();  //click on search button
        await expect(page.locator("h2 a").nth(0)).toContainText(item, { ignoreCase: true }); //check result contains text
    })
})*/


//using describe block
test.describe("searching items", async () => {
    searchItems.forEach((item) => {
        test(`login test of ${item}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");
            await page.locator("[value='Search store']").fill(item);//fill the value in searchbox
            await page.locator(".button-1.search-box-button").click();  //click on search button
            await expect(page.locator("h2 a").nth(0)).toContainText(item, { ignoreCase: true }); //check result contains text
        })
    })

})


