import{test, expect, Locator} from '@playwright/test';

test('locator practice test' , async ({page})=>{


    ///1.page.getByAltText();
   /*await page.goto("https://www.makemytrip.com/");
    const logo:Locator = page.getByAltText("Make My Trip");
    await logo.click();

    //2. page.getByText();
    await expect(page.getByText("List Your Property")).toBeVisible();

    //3. page.getByRole();
    await expect (page.getByRole("button", {name: 'Search'})).toBeVisible();
    await page.getByRole("button", {name:'Search'}).click();

    //4. page.getByLabel();
    await expect (page.getByLabel("tripType")).toBeVisible();*/


    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole("button",{name:'Login'}).click();
    await page.waitForTimeout(2000);

    await page.locator("//li[1]//a[1]//span[1]").click();

    await page.getByPlaceholder("Type for hints...").fill("John");
    await page.getByRole("button", {name:'Reset'}).click();



})