import { test, expect, Locator } from "@playwright/test";


/* Learned: below topics 20.12.2026(Sunday)
 1. text input / text box / input box
 2. Radio Buttons
 3. Check Boxes
*/

/*-------------------- text input / text box / input box --------------------*/
test('Text Input Actions Test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const textBox: Locator = page.locator("#name");
    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();

    const maxLength: string | null = await textBox.getAttribute("maxlength");
    expect(maxLength).toBe('15');

    await textBox.fill("John Kenady");
    const enteredValue: string = await textBox.inputValue();
    expect(enteredValue).toBe('John Kenady');

    await page.waitForTimeout(3000);

})


/*-------------------- Radio Buttons --------------------*/
test('Radio Button Actions Test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const maleRadioButton: Locator = page.locator('#male');
    await expect(maleRadioButton).toBeVisible();
    await expect(maleRadioButton).toBeEnabled();

    expect(await maleRadioButton.isChecked()).toBe(false);

    await maleRadioButton.check();
    expect(await maleRadioButton.isChecked()).toBe(true);
    await expect(maleRadioButton).toBeChecked(); //preferable toBeChecked()

})



/* -------------------- Check Boxes --------------------*/

test.only('Checkbox Actions Test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //1. check the check box
    const sunday: Locator = page.getByLabel("Sunday");
    await expect(sunday).toBeVisible();
    await expect(sunday).toBeEnabled();

    await expect(await sunday.isChecked()).toBe(false); //initially checkbox should unchecked
    // await sunday.check();
    // await expect(sunday).toBeChecked();


    //2. check the all checkboxes
    const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const checkboxes: Locator[] = days.map((index) => page.getByLabel(index));
    expect(checkboxes.length).toBe(7);

    /*for (const checkbox of checkboxes) {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
    await page.waitForTimeout(2000);*/


    //3. Uncheck Last 3 checkboxes
    /*for (const checkbox of checkboxes.slice(-3)) {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }
    await page.waitForTimeout(2000);*/


    //4. check unchecked checkboxes and uncheck checked checkboxes

    /*for (const checkbox of checkboxes) {

        if (await checkbox.isChecked()) {
            //if checkbox checked
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();

        }
        else {
            //if checkbox not checked
            await checkbox.check();
            await expect(checkbox).toBeChecked();

        }

    }
    await page.waitForTimeout(3000);*/


    //5. Randomely select checkbox : select checkboxes of index (1,3,6)
    /*const indexes: number[] = [1, 3, 6];
    for (const i of indexes) {
        await checkboxes[i].check();
        await expect(checkboxes[i]).toBeChecked();
    }*/

    //6. check any random checkbox
    const dayName:string = "Monday";
    for(const day of days){
        if(day.toLowerCase()===dayName.toLowerCase()){
            const monday:Locator = page.getByLabel(dayName);
            await monday.setChecked(true);
            //await monday.check();
            await expect(monday).toBeChecked();
        }
    }






    await page.waitForTimeout(5000);

})