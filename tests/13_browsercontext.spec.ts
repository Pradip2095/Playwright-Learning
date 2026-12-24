
//Browser context, Tabs, Pages/Popups

//Browser ---> Context ----> Page

//Browser: chromium, firefox, webkit
//Context: we have multiple constext for multiple users/app for the same browser.
//Page: New Tab, Window, Popup

import { test, expect, chromium, firefox, webkit } from "@playwright/test";

test("Browser context Test", async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();

    // Creating 2 pages
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    console.log("Number of pages created: ", context.pages().length);

    //Open 2 Url's on both pages
    await page1.goto("https://playwright.dev/");
    expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");

    await page2.goto("https://www.selenium.dev/");
    expect(page2).toHaveTitle("Selenium");


    await page1.waitForTimeout(3000);
    await page2.waitForTimeout(3000);

})


test("handle Tab Test", async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();

    // Creating parent page
    const parentPage = await context.newPage();

    //Opening 1 Url
    await parentPage.goto("https://testautomationpractice.blogspot.com/");

    //2 statements should go parellely
    // context.waitForEvent('page');
    // await parentPage.locator("button:has-text('New Tab')").click();

    const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator("button:has-text('New Tab')").click()]);

    //Approach-1: switch between pages and get title
    const pages = context.pages();
    console.log("Number od pages created: ", pages.length);

    console.log("Title of parent page: ", await pages[0].title());
    console.log("Title of child page: ", await pages[1].title());

    //Approach-2: alternate
    console.log("Title of parent page: ", await parentPage.title());
    console.log("Title of child page: ", await childPage.title());

})
