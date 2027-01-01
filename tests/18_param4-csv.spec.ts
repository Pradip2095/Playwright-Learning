
/*
Pre-requisits
Install the csv-parse package using the following command
npm install csv-parse --save-dev
*/

import { test, expect } from "@playwright/test";
import fs from 'fs';
import { parse } from 'csv-parse/sync';

type LoginRecord = {
    email: string;  
    password: string;
    validity: string;
};

//Reading data from CSV
const csvPath = 'testdata/data.csv';
const fileContent = fs.readFileSync(csvPath, 'utf-8');
const records = parse<LoginRecord>(fileContent,
    {
        columns: true,
        skip_empty_lines: true
    });



test.describe("login tests", async () => {
    
    for (const data of records) {

        test(`login test ${data.email} ${data.password}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/login");
            await page.locator("#Email").fill(data.email);
            await page.locator("#Password").fill(data.password);
            await page.locator(".button-1.login-button").click();

            if (data.validity.toLowerCase() === "valid") {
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
})