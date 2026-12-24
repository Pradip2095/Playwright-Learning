import { test, expect, Locator, Page } from "@playwright/test";

//Created a generic datepicker function
async function datepicker(year: string, month: string, date: string, page: Page, isFuture: boolean) {

    while (true) {

        const currentMonth = await page.locator(".ui-datepicker-month").textContent();
        const currentYear = await page.locator(".ui-datepicker-year").textContent();

        if (currentYear === year && currentMonth === month) {
            break;
        }

        if (isFuture) {
            await page.locator("a[title='Next']").click(); // for next
        } else {
            await page.locator("a[title='Prev']").click(); //for previous 
        }


    }

    const allDates: Locator[] = await page.locator(".ui-datepicker-calendar td").all();
    for (const dt of allDates) {
        const currentDate = await dt.textContent();
        if (currentDate === date) {
            dt.click();
            break;
        }
    }


}


test('jQuery date picker test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const dateInput: Locator = page.locator("input#datepicker");
    await dateInput.scrollIntoViewIfNeeded();
    await expect(dateInput).toBeVisible();

    //Approach-1 : using fill() method
    //await dateInput.fill("12/30/2026");

    //Approach-2: using date picker
    const year = "2028";
    const month = "June";
    const date = "25";

    await dateInput.click();

    //calling the genric function
    datepicker(year, month, date, page, true);

    const expectedDate = "06/25/2028";
    await expect(dateInput).toHaveValue(expectedDate);

    await page.waitForTimeout(2000);
})


test('practice date picket test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const dateInput: Locator = page.locator("input[name='SelectedDate']");
    await dateInput.scrollIntoViewIfNeeded();
    await expect(dateInput).toBeVisible();

    //Approach-1 : using fill method is not applicatnle because it is readonly

    //Approach-2 : using datepicker logic.

    const year = "2028";
    const month = "Aug";
    const date = "20";

    await dateInput.click();
    const monthDropdown: Locator = page.locator(".ui-datepicker-month");
    const yearDropdown: Locator = page.locator(".ui-datepicker-year");

    monthDropdown.selectOption(month);
    yearDropdown.selectOption(year);

    const allDates: Locator[] = await page.locator("table.ui-datepicker-calendar td").all();
    for (const dt of allDates) {
        const currentDate: string = await dt.innerText();
        if (currentDate === date) {
            await dt.click();
            break;
        }
    }

    const expectedDate = "20/08/2028";
    await expect(dateInput).toHaveValue(expectedDate);

    await page.waitForTimeout(2000);
})


test.only('start date and end date picker', async ({ page }) => {

    await page.goto("https://www.dummyticket.com/dummy-ticket-for-visa-application/");

    await page.locator("//input[@id='product_549']").click();

    await page.locator("#travname").fill("paaardippp");
    await page.locator("#travlastname").fill("Rooccckkstar");

    const dateInput = page.locator("#dob");
    const currentMonth = page.locator("select[aria-label='Select month']");
    const currentYear = page.locator("select[aria-label='Select year']");

    await dateInput.click();

    await currentMonth.selectOption({value: '7'});
    await currentYear.selectOption("1995");

    const allDates = await page.locator(".ui-datepicker-calendar td").all();
    for(const dt of allDates){
        const currentDate = await dt.innerText();
        if(currentDate=== '20'){
            await dt.click();
            break;
        }

    }




    await page.waitForTimeout(3000);



})