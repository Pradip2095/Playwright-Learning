import { test, expect } from "@playwright/test";

test('frame demo', async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/");

    // check number of frmaes present
    const frames = page.frames();
    console.log("Number of frames on this page: ", frames.length);

    //get the frame
    /*const frame1 = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_1" });

    if (frame1) {
        await frame1.locator("[name='mytext1']").fill("John");
        //or
        //frame.fill("[name='mytext1']", "Hello");
    } else {
        console.log("No frame present...");
    }*/


    //Approach-2: Using page.frameLocator()
    const input = page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
    await input.fill("John");

    await page.waitForTimeout(3000);

})


test('Inner/child frame demo', async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3' });
    if (frame3) {

        await frame3.locator("[name='mytext3']").fill("Hello");
        const childFrames = frame3.childFrames();
        console.log("Number of child frames: ", childFrames.length);

       const radio = childFrames[0].getByLabel("I am a human");
       await radio.check();
       await expect(radio).toBeChecked();
    }
    else {
        console.log("No frame3 present...");
    }

    await page.waitForTimeout(3000);

})