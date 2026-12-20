//2 Types of css locators
/*
1. Absolute Locator
2. Relative Locator
*/

/*
 tag with id     tag#id       or   #id
 tag with class  tag.class    or   .class
 tag with any other attribute  tag[attribute=value]    or [attribute=value]
 tag with class & attribute    tag.class[attribute=value]  or .class[attribute=value]

*/

import{test, expect, Locator} from "@playwright/test";

test('css locator test', async({page}) =>{

    await page.goto("https://demowebshop.tricentis.com/");

    //css locator:  tag with id
//    const csswith_id:Locator = page.locator("input#small-searchterms"); //tag with id(tag#id)
//    await expect(csswith_id).toBeVisible();
//    await csswith_id.fill("IPhone17");
//    await page.waitForTimeout(3000);

    //css locator:  tag with class
    //const csswith_class:Locator=page.locator("input.search-box-text"); //tag with class(tag.class)
//    const csswith_class:Locator = page.locator(".search-box-text");    // (.class)
//    await csswith_class.fill("IPhone18");


    //css locator: tag with attribute
    //const csswith_attribute:Locator = page.locator("input[name='q']"); //tag with attibute
    //const csswith_attribute:Locator = page.locator("[name='q']");        //only attribute
    //await expect(csswith_attribute).toBeVisible();
    //await csswith_attribute.fill("Samsung S26 Ultra");
    //await page.waitForTimeout(2000);


    //css locator: tag with class & attribute
    //const csswithclass_andattribute:Locator = page.locator("input.search-box-text[value='Search store']"); //tag with class and attribute
    const csswithclass_andattribute:Locator = page.locator(".search-box-text[value='Search store']");// tag .with class and attribute
    await csswithclass_andattribute.fill("Nokia 205");
})