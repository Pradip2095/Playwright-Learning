
import { test, expect, Locator } from "@playwright/test";

test('Pagination Table Test', async ({ page }) => {

    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    const table: Locator = page.locator("table tbody");
    await expect(table).toBeVisible();

    //1. get table rows
    let hasNextPage = true;
    while (hasNextPage) {
        await page.waitForTimeout(1000);
        const allRows: Locator[] = await table.locator('tr').all();
        for (const row of allRows) {
            const rowText = await row.innerText();
            console.log(rowText);
        }

        await page.waitForTimeout(2000);
        const nextButton: Locator = page.locator("button[aria-label='Next']");
        const isButtonDisabled: string | null = await nextButton.getAttribute("class");

        if (isButtonDisabled?.includes('disabled')) {
            hasNextPage = false;
            console.log("No next page is present..");

        } else {
            await nextButton.click();
            console.log("clicked on next page...");
        }
    }
})


test('filter rows from dropdow', async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    const table: Locator = page.locator("table tbody");
    await expect(table).toBeVisible();

    const dropdown: Locator = page.locator("select[aria-controls='example']");
    await expect(dropdown).toBeVisible();

    await dropdown.selectOption("25");

    await page.waitForTimeout(2000);
    //Approach-1
    const rows = await page.locator("#example tbody tr").all();
    expect(rows.length).toBe(25);

    //Approach-2
    const rows2 = table.locator("tr");
    await expect(rows2).toHaveCount(25);
})



test('search for specific data in a table', async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

    const searchBox: Locator = page.locator("#dt-search-0");
    await expect(searchBox).toBeVisible();

    await searchBox.fill("Thor Walton");
    await page.waitForTimeout(2000);

    const rows = await page.locator("#example tbody tr").all();

    if(rows.length>=1){
        let matchFound = false;
        for(let row of rows){
            const rowText = await row.innerText();

            if(rowText.includes("Thor Walton")){
                console.log("Record found...");
                matchFound = true;
                break;
            }
        }
        //expect(matchFound).toBe(true); // or 
        expect(matchFound).toBeTruthy(); 

    }else{
        console.log("No Search Record present....");
    }

})