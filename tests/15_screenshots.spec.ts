import { test, expect } from "@playwright/test";

test("Screenshots Demo", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    const timestamp = Date.now();

    //page screenshot
    //await page.screenshot({ path: 'screenshots/' + 'HomePage' + timestamp + '.png' });

    // full page screenshot
    //await page.screenshot({ path: 'screenshots/' + 'FullPage' + timestamp + '.png', fullPage:true});

    //element screenshot
    // const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    // await logo.screenshot({ path: 'screenshots/' + 'logo' + timestamp + '.png' });

    //section screenshot
    await page.locator(".product-grid.home-page-product-grid").screenshot({path: 'screenshots/' + 'featureproducts' + timestamp + '.png'});

})