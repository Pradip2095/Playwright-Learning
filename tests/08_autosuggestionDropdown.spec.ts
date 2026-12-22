
import{test, expect, Locator} from "@playwright/test";

test('Flipkart: Autsuggestion dropdown test', async ({page}) =>{

await page.goto("https://www.flipkart.com/");
await page.waitForTimeout(2000);

//close lofin popup if opened
const loginCloseButton:Locator = page.locator("[role='button']");
await page.waitForTimeout(2000);
if(await loginCloseButton.isVisible()){
    await loginCloseButton.click();
}
await page.waitForTimeout(2000);

// search product in searchbox using partial text 
const serachBox:Locator = await page.locator("form[action='/search'] input[name='q']");
await serachBox.click();
await serachBox.fill("smart");

//get count of all options
const allOptions:Locator = page.locator("ul>li");
await page.waitForTimeout(2000);
const count:number = await allOptions.count();
console.log("Options Count: ", count);

//print one option
console.log(await allOptions.nth(5).textContent());


//print all dropdown options
for(let i=0; i<count; i++){
    const text:string | null = await allOptions.nth(i).textContent();
    if(text==="smart watch mens"){
      await allOptions.nth(i).click();
      break;
    }
}


await page.waitForTimeout(3000);
})


test.only('Myntra: Autosuggestion dropdown test', async({page})=>{

    //Open login page
    await page.goto("https://www.myntra.com/");

    //search product
    const searchBox:Locator = page.locator(".desktop-container input.desktop-searchBar");
    searchBox.fill("mobile");

    //count of all options
    const allOptions:Locator = page.locator("div.desktop-autoSuggest>ul>li");
    const count:number = await allOptions.count();
    console.log("Count of all Options: ", count);

    const allOptionText:string[] = await allOptions.allTextContents();

    for(let i=0; i<count; i++){
        const option:string | null = await allOptions.nth(i).textContent();
        if(option==="Full-Time Permanent"){
            allOptions.nth(i).click();
            break;
        }
    }



})