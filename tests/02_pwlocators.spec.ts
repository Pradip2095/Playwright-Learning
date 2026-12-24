/*
1. page.getByAltText() to locate an element, usually image, by its text alternative.
2. page.getByText() to locate by text content.
3. page.getByRole() to locate by explicit and implicit accessibility attributes.
4. page.getByLabel() to locate a form control by associated label's text.
5. page.getByPlaceholder() to locate an input by placeholder.

6. page.getByTitle() to locate an element by its title attribute.
7. page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

*/

import { test, expect, Locator } from '@playwright/test';

test('locators in playright', async ({ page }) => {

    //1.page.getByAltText() - to locate an element, usually image, by its text alternative.

    await page.goto("https://www.makemytrip.com/", {
        waitUntil: "domcontentloaded",
        timeout: 60_000,
    });
    const logo: Locator = page.getByAltText("Make My Trip");
    await expect(logo).toBeVisible();


    //2. page.getByText() - to locate by text content.

    /*const text:Locator = page.getByText("Welcome to our store");
    await expect (text).toBeVisible();
    //OR
    await expect(page.getByText("Welcome to our store")).toBeVisible();


    //3. page.getByRole() to locate by explicit and implicit accessibility attributes.
    await page.getByRole("link", {name:'Register'}).click();
    await expect(page.getByRole("heading", {name: 'Register'})).toBeVisible();


    //4. page.getByLabel() to locate a form control by associated label's text.

    await page.getByLabel("First name:").fill("John");
    await page.getByLabel("Last name:").fill("Kenedy");
    await page.getByLabel("Email:").fill("abc@gmail.com");


    //5. page.getByPlaceholder() to locate an input by placeholder.
    await page.getByPlaceholder("Search store").fill("Apple MacBook Pro");*/

})
