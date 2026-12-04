const {test, expect} = require('@playwright/test');


test ('Browser Context playwright Test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://dev.authzump.ai/appLogin?appCode=leadzump&clientCode=SYSTEM&redirectUrl=https%3A%2F%2Fdev.leadzump.ai%2Fdeals");
    console.log(await page.title());
});

test("page playwright test ", async ({page})=>
{
    await page.goto("https://google.com");
    console.log(await page.title());
     await expect(page).toHaveTitle("Google");
});

test("Browser context Validating Login Error", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.user

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    // Correct selectors
    await page.locator("#username").fill("rahulshetty");
    await page.locator("#password").fill("learning");

    // Correct click
    await page.locator("#signInBtn").click();

    // Error message locator
    const errorMsg = page.locator("[style*='block']");

    console.log(await errorMsg.textContent());

    // Correct assertion
    await expect(errorMsg).toContainText("Incorrect username/password");
});

/* test('Validate product titles after login', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client");

    // Login
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking000");
    await page.locator("button[type='submit']").click();

    // Wait until products appear
    const products = page.locator(".card-body b");
    await expect(products.first()).toBeVisible();

    // Capture all product titles
    const titles = await products.allTextContents();
    console.log(titles);

    // Assertion (VERY IMPORTANT)
    expect(titles.length).toBeGreaterThan(0);
});


test('Browser context - validation error login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const password = page.locator("[type='password']");
    const errorMsg = page.locator("[style*='block']");

    await userName.type("rahulshetty");
    await password.type("learning");
    await signIn.click();

    console.log(await errorMsg.textContent());
    await expect(errorMsg).toContainText("incorrect");

    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
});


test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").type("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 
});
*/



