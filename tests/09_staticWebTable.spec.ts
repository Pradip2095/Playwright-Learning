import { test, expect, Locator } from "@playwright/test";

test('Static Web Table Test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const table: Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    //1) count number of rows in table
    //const rows:Locator = page.locator("table[name='BookTable'] tbody tr"); //or
    const rows: Locator = table.locator("tr"); // chaining of locator
    await expect(rows).toHaveCount(7); //7    //approach-1

    const rowCount: number = await rows.count();
    expect(rowCount).toBe(7); // approach-2


    //2) count number of header/columns
    const columns: Locator = rows.locator("th");
    await expect(columns).toHaveCount(4); //4   //approach-1

    const columnsCount: number = await columns.count();
    expect(columnsCount).toBe(4);// approach-2

    //3) Read all data from 2nd row (index 2 means 3rd row including header)
    const secondRowData: Locator = await rows.nth(2).locator("td");
    const secondRowText: string[] = await secondRowData.allInnerTexts();
    console.log(secondRowText);
    await expect(secondRowData).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);//or
    expect(secondRowText).toStrictEqual(['Learn Java', 'Mukesh', 'Java', '500']);


    //4) Read all data from table (Excluding header)
    const allRowsData: Locator[] = await rows.all(); //get all rows locator
    for (let row of allRowsData) {
        const columnText: string[] = await row.locator("td").allInnerTexts();
        console.log(columnText.join('\t'));
    }


    //5) Print book name where auther is mukesh
    const mukeshBooks: string[] = [];
    for (let row of allRowsData.slice(1)) { // slice(1)---> removes the 
        const cells: string[] = await row.locator("td").allInnerTexts();
        const auther = cells[1];
        const book = cells[0];
        if (auther === "Mukesh") {
            console.log(`${book} \t ${auther}`);
            mukeshBooks.push(book);
        }
    }
    expect(mukeshBooks).toHaveLength(2);

    //6) calculate total price of all books
    let totalPrice: number = 0;
    for (let row of allRowsData.slice(1)) { // slice(1)---> removes the 
        const cells: string[] = await row.locator("td").allInnerTexts();
        const price = cells[3];
        totalPrice = totalPrice + parseInt(price);
        console.log("All Book Price", totalPrice);

    }
})