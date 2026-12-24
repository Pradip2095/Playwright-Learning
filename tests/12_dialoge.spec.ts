import { test, expect } from "@playwright/test";

// 1)Simple Alert, 2)Confirmation Alert, 3)Promp Alert

/*--------------Simple Alert---------------*/
test("simple dialoge", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        console.log("Dialog Type: ", dialog.type()); // Return type of alert
        expect(dialog.type()).toContain("alert");
        console.log("Dialog Message: ", dialog.message()); // Return Message of Alert
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();
    });

    await page.locator("#alertBtn").click();
    await page.waitForTimeout(3000);
})


/*--------------Confirmation Alert---------------*/
test("Confirm dialoge", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        console.log("Dialog Type: ", dialog.type()); // Return type of alert
        expect(dialog.type()).toContain("confirm");
        console.log("Dialog Message: ", dialog.message()); // Return Message of Alert
        expect(dialog.message()).toContain("Press a button!");
        dialog.accept();  // accepting alert
        //dialog.dismiss(); // dismissing alert
    });

    await page.locator("#confirmBtn").click();

    const text = await page.locator("#demo").textContent();
    console.log("Output Text: ", text);

    await expect(page.locator("#demo")).toHaveText("You pressed OK!"); // assertion after accepting alert
    //await expect(page.locator("#demo")).toHaveText("You pressed Cancel!"); // assertion after dismissing alert


    await page.waitForTimeout(3000);
})


/*--------------Prompt Alert---------------*/
test.only("Prompt dialoge", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        console.log("Dialog Type: ", dialog.type()); // Return type of alert
        expect(dialog.type()).toContain("prompt");
        console.log("Dialog Message: ", dialog.message()); // Return Message of Alert
        expect(dialog.message()).toContain("Please enter your name:");
        //Assert default text present in alert input box
        expect(dialog.defaultValue()).toContain("Harry Potter");
        //accept alert and change default value
        dialog.accept("John");  // accepting alert
        //dismissing alert
        //dialog.dismiss();  // dismissing alert

    });

    await page.locator("#promptBtn").click();

    const text = await page.locator("#demo").textContent();
    console.log("Output Text: ", text);

    await expect(page.locator("#demo")).toHaveText("Hello John! How are you today?"); // assertion after accepting alert
    //await expect(page.locator("#demo")).toHaveText("User cancelled the prompt."); // assertion after dismissing alert


    await page.waitForTimeout(3000);
})