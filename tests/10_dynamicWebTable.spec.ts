import { test, expect } from "@playwright/test";

test('Dynamic Web Table Test', async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const table = page.locator("table>tbody");
    await expect(table).toBeVisible();

    const rows = await table.locator("tr").all();
    console.log("No of rows in table: ", rows.length);
    expect(rows).toHaveLength(4);

    let cpuLoad = "";
    for (const row of rows) {
        const text = await row.locator("td").nth(0).innerText();
        console.log("First Column Text: ", text);

        if (text === "Chrome") {
            //const cpuLoad = await row.locator('td:has-text("%")').innerText();
            cpuLoad = await row.locator('td', { hasText: '%' }).innerText();
            console.log(cpuLoad);
            break;
        }
    }

    //compare it with to value in the yellow label 
    const chromeCPU = page.locator("#chrome-cpu");
    const chromeCPUText = await chromeCPU.innerText();
    console.log("Yellow chrome load text: ", chromeCPUText);

    if (chromeCPUText.includes(cpuLoad)) {
        console.log("Table CPU load match with chrome");
    } else {

        console.log("chrome load not matched with yellow text");
    }

    expect(chromeCPUText).toContain(cpuLoad);

    await page.waitForTimeout(3000);

})