import{test, expect} from "@playwright/test";

/*
1. test1 - sanity
2. test2 - sanity, regression
3. test3 - regression

**** command ****
1. Run Sanity Tests
 npx playwright test tagging.spec.ts --grep '@sanity'

2. Run Regression Tests
npx playwright test tagging.spec.ts --grep '@regression'

3. Run All Sanity & Regression Tests
npx playwright test tagging.spec.ts --grep '(?=.*@sanity)(?=.*@regression)'

4. Run TC either sanity or regression
npx playwright test tagging.spec.ts --grep '@sanity | @regression'

5. Run Test Case other than sanity
npx playwright test tagging.spec.ts --grep-invert '@sanity'

*/
test("check title of the home page, {tag: '@sanity'}", async({page}) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

test("verify title of the home page, {tag: '@regression'}", async({page}) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

test("Compare title of the home page, {tag: ['@sanity','@regression']}", async({page}) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

