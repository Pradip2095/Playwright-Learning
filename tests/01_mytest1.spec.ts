import {test, expect} from '@playwright/test';

test("verify page url", async({page})=>{
    await page.goto("https://playwrightautomation.com/");
    let url:string = await page.url();
    console.log("URL: ", url);
    await expect(page).toHaveURL(/playwrightautomation/);

})