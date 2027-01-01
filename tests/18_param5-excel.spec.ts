import { test, expect } from "@playwright/test";
import fs from 'fs';
import * as XLSX from 'xlsx';


// Reading from Excel file
//file--->workbook--->sheets--->rows & columns
const excelPath = 'testdata/dataxl.xlsx.csv';
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// Convert the worksheet to JSON format
const loginData: any[] = XLSX.utils.sheet_to_json(worksheet);


test.describe("login tests", async () => {
    
    for (const {email, password, validity}  of loginData) {

        test(`login test ${email} ${password}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/login");
            await page.locator("#Email").fill(email);
            await page.locator("#Password").fill(password);
            await page.locator(".button-1.login-button").click();

            if (validity.toLowerCase() === "valid") {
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