import { test, expect, Locator } from "@playwright/test";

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


test.only('Dynamic Web Table Practice Test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const table: Locator = page.locator("table#taskTable>tbody");
    await table.scrollIntoViewIfNeeded();
    await expect(table).toBeVisible();

    const rows: Locator[] = await table.locator("tr").all();
    console.log("No of rows present in Table: ", rows.length);

    //get table cell data
    let chromeCPUPerc = "";
    let fireFoxMemoryMB = "";
    let networkSpeedChromeProcess = "";
    let fireFoxDiscSpace = "";
    for (const row of rows) {
        const rowText = await row.locator("td").nth(0).textContent();
        console.log("Name Column Text: ", rowText)

        if (rowText === "Chrome") {
            chromeCPUPerc = (await row.locator("td", { hasText: ('%') }).innerText()).trim();
            networkSpeedChromeProcess = ((await row.locator("td", { hasText: ('Mbps') }).innerText()).trim());
            
        } else if (rowText === "Firefox") {
            fireFoxMemoryMB = (await row.locator("td", { hasText: (/MB$/) }).innerText()).trim();
            fireFoxDiscSpace = (await row.locator('td:has-text("MB/s")').innerText()).trim();
        } else {
            console.log("No matching text found");
        }
    }

    const chromeCPU = await page.locator("strong[class='chrome-cpu']").innerText();
    const firefoxMemory = await page.locator("strong[class='firefox-memory']").innerText();
    const chromeNetwork = await page.locator("strong[class='chrome-network']").innerText();
    const firefoxDisc = await page.locator("strong[class='firefox-disk']").innerText();

    //print label text
    console.log(`Table Chrome CPU%: ${chromeCPUPerc}, Text Chrome CPU%: ${chromeCPU}`);
    console.log(`Table Firefox Memory: ${fireFoxMemoryMB}, Text Firefox Memory: ${firefoxMemory}`);
    console.log(`Table Chrome Network: ${networkSpeedChromeProcess}, Text Chrome Network: ${chromeNetwork}`);
    console.log(`Table Firefox Disc: ${fireFoxDiscSpace}, Text Firefox Disc: ${firefoxDisc}`);

    //Arretion of table cell data and label data.
    expect(chromeCPU).toStrictEqual(chromeCPUPerc);
    expect(chromeNetwork).toStrictEqual(networkSpeedChromeProcess);
    expect(firefoxMemory).toStrictEqual(fireFoxMemoryMB);
    expect(firefoxDisc).toStrictEqual(fireFoxDiscSpace);

    await page.waitForTimeout(2000);

})