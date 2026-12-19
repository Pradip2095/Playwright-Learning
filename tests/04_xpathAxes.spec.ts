import { test, expect, Locator } from '@playwright/test';

test('xpath axes demo', async ({ page }) => {
    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    //1.self axes: Select  <td> element that contain Germany
    const germanyCell: Locator = page.locator("//td[text()='Germany']/self::td");
    console.log("Germany Cell: ", germanyCell.textContent());

    //2.parent axes: Got parent <tr> of the germany cell
    const parentRow = page.locator("//td[text()='Germany']/parent::tr");
    await expect(parentRow).toContainText("Alfreds Futterkiste Maria Anders	Germany");
    console.log("Germany Cell Parent: ", parentRow);

    //3. child axes: Got child <td> of the tr[1] row
    const childElement: Locator = page.locator("//table[@id='customers']//tr[2]/child::*");
    await expect(childElement).toHaveCount(3);

    //4. ancestor axes: Get ancestor <table> of the germany cell
    const ancestorElement: Locator = page.locator("//td[text()='Germany']/ancestor::table");
    await expect(ancestorElement).toHaveAttribute('id', 'customers');

    //5. descendant axes: Get all <td> elements of the table
    const allIds: Locator = page.locator("//table[@id='customers']/descendant::td");
    await expect(allIds).toHaveCount(18);

    //6. following axes:  get all following sibling and child elements
    const followingElements: Locator = page.locator("//td[normalize-space()='Germany']/following::td[1]");
    await expect(followingElements).toHaveText("Centro comercial Moctezuma");

    //7. following-sibling axes: get only sibling elements
    // const followingSiblingElements:Locator = page.locator("//td[normalize-space()='Germany']/following-sibling::td");
    // await expect(followingSiblingElements).toHaveCount(0);

    const followingSiblingElements: Locator = page.locator("//td[normalize-space()='Maria Anders']/following-sibling::td");
    await expect(followingSiblingElements).toHaveCount(1);

    //8. preceding axes: get all preceding elements
    const precedingElement: Locator = page.locator("//td[normalize-space()='Germany']/preceding::td[1]");
    await expect(precedingElement).toHaveText("Maria Anders");


    //9. preceding-sibling axes: get all preceding elements
    const precedingSiblingElement: Locator = page.locator("//td[normalize-space()='Germany']/preceding-sibling::td");
    await expect(precedingSiblingElement).toHaveCount(2);
    await expect(precedingSiblingElement.nth(0)).toHaveText("Alfreds Futterkiste");
    await expect(precedingSiblingElement.nth(1)).toHaveText("Maria Anders");


})