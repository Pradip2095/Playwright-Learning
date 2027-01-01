
import{test, expect} from "@playwright/test";


//test.describe.configure({mode: 'serial'});  //execute in serial mode
//test.describe.configure({mode: 'parallel'}); //execute in parallel mode

test("Test1", async({page}) => {
    console.log("This is Test1");
})

test("Test2", async({page}) => {
    console.log("This is Test2");
})

test("Test3", async({page}) => {
    console.log("This is Test3");
})

test("Test4", async({page}) => {
    console.log("This is Test4");
})

test("Test5", async({page}) => {
    console.log("This is Test5");
})
