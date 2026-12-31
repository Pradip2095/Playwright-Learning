import { test, expect } from "@playwright/test";


test.beforeAll("Before All", async() =>{
    console.log("This is Before All...");
})

test.afterAll("After All", async() =>{
    console.log("This is After All...");
})

test.beforeEach("Before Each", async()=>{
    console.log("This is Before Each...");
})

test.afterEach("After Each", async()=>{
    console.log("This is After Each...");
})


test('Test1', async () => {
    console.log("this is test1...");
})

test('Test2', async () => {
    console.log("this is test2...");
})

test('Test3', async () => {
    console.log("this is test3...");
})

test('Test4', async () => {
    console.log("this is test4...");
})