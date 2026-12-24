import { test, expect } from "@playwright/test";

test('frame demo', async ({ page }) => {

    await page.goto("https://ui.vision/demo/iframes");

    // check number of frmaes present
    const frames = page.frames();
    console.log("Number of frames on this page: ", frames.length);

    //get the frame
    const frame = page.frame({url:"https://docs.google.com/forms/u/0/d/e/1FAIpQLScP-K8zi-9ar0MCq93D3VIFhegSNPveBfdLqiMfTYR9Q1iSKQ/formResponse?embedded=true"});

    if (frame) {
        const radio = await frame.locator("div[role='radio'][aria-label='I am a human']");
        await radio.check();
        await expect(radio).toBeChecked();

        //or
        //frame.fill("input[type='text']", "Hello");
    }else{
        console.log("No frame present...");
    }
    

    //Approach-2: Using page.frameLocator()

    const webTestingCheckbox = page.frameLocator("(//div[@class='span12']//iframe)[1]").locator("[aria-label='Web Testing']");
    await webTestingCheckbox.check();
    await expect(webTestingCheckbox).toBeChecked();


await page.waitForTimeout(3000);

})