import { test, expect, Locator } from "@playwright/test";

test('Job Title: Bootstrap dropdown test', async ({ page }) => {

    //Open login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //login in application
    await page.locator("input[name='username']").fill("Admin");
    await page.locator("input[name='password']").fill("admin123");
    await page.getByRole("button", { name: 'Login' }).click();

    //select PIM menu
    await page.locator("//span[text()='PIM']").click();

    //click on dropdown
    const dropdowns: Locator = page.locator("div[class='oxd-form-row']  i");
    await dropdowns.nth(2).click();
    await page.waitForTimeout(2000)

    //get count of all dropdown options
    const allOptions: Locator = page.locator("div[role='listbox']>div");
    const count = await allOptions.count();
    console.log("Dropdown Options Count: ", count);

    //get allTextContent() of allOptions
    const OptionsText: string[] = await allOptions.allTextContents();
    console.log("All Options Text: ", OptionsText);

    for (const option of OptionsText) {
        console.log("Option: ", option);
    }

    for (let i = 0; i < count; i++) {
        const value: string | null = await allOptions.nth(i).textContent();
        if (value === "Automaton Tester") {
            await allOptions.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(3000);
})



test.only('Employment Status: Bootstrap dropdown test', async ({ page }) => {

    //Open login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //login in application
    await page.locator("input[name='username']").fill("Admin");
    await page.locator("input[name='password']").fill("admin123");
    await page.getByRole("button", { name: 'Login' }).click();

    //select PIM menu
    await page.locator("//span[text()='PIM']").click();

    //click on dropdown
    const dropdowns: Locator = page.locator("div[class='oxd-form-row']  i");
    await dropdowns.nth(0).click();
    await page.waitForTimeout(2000)

    //get count of all dropdown options
    const allOptions: Locator = page.locator("div[role='listbox'] span");
    const count = await allOptions.count();
    console.log("Dropdown Options Count: ", count);

    //get allTextContent() of allOptions
    const OptionsText: string[] = await allOptions.allTextContents();
    console.log("All Options Text: ", OptionsText);

    for (let i = 0; i < count; i++) {
        const value: string | null = await allOptions.nth(i).textContent();
        if (value === "Full-Time Permanent") {
            await allOptions.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(3000);
})