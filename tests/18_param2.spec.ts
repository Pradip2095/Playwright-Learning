
import { test, expect } from "@playwright/test";

const testData = [
    ['laura.taylor12345@example.com', 'test@123', 'valid'],
    ['invaliduser@example.com', 'wrongpassword', 'invalid'],
    ['validuser@example.com', 'wrongpassword', 'invalid'],
    ['', '', 'invalid']
];


test.describe("login tests", async () => {
    //Using for of loop
    for (const [email, password, validity] of testData) {
        test(`login test for ${email} and ${password}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/login");
            await page.locator("#Email").fill(email);
            await page.locator("#Password").fill(password);
            await page.locator(".button-1.login-button").click();

            if (validity === "valid") {
                //assert logout link is visible - indicates successful login 
                const logoutBtn = page.locator("a[href='/logout']");
                await expect(logoutBtn).toBeVisible({ timeout: 3000 });
            } else {

                // Assert error message is visible
                const errorMessage = page.locator(".validation-summary-errors");
                await expect(errorMessage).toBeVisible({ timeout: 3000 });

                //Assert user still on the login page
                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
            }
        })
    }

});





