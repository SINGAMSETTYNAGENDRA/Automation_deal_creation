const { test, expect } = require("@playwright/test");

test('Browser Context playwright Test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title()); 
    await expect(page).toHaveTitle("Leadzump");
    await page.getByTitle('SIGN IN').first().click();
    await page.getByPlaceholder("Enter your email").fill("Leadzump123+N@gmail.com");
    await page.getByPlaceholder("Enter password").fill("Naga@444");

    await page.getByTitle("Sign in").last().click();
    await page.getByTitle("NAGEN2").click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump - Deals");
    await page.locator('[href="/businessPartners"]').click();
    await page.getByPlaceholder("Search by name or phone").fill("7544334479");
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    await page.getByRole('row', { name: /Dummy CP/i }).first().click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    // await page.waitForSelector("[id='6dMprh4jlj5gdts7eSrirV']", { state: 'visible' });
    // await page.locator("[id='6dMprh4jlj5gdts7eSrirV']").click();
    //await page.locator('[    await page.locator('[class="comp compDropdown  _filled _primary  _hasValue    "]').click();
    //await page.locator('[class="_rightIcon fa-solid fa-angle-down _pointer"]').click();

    const value = page.locator("//div[@title='Sales8 User8']").page();
    console.log(value);
    await value.click();
    await page.waitForTimeout(5000);
    await page.getByRole('option', { name: 'Sales9 User9' }).click();
    await expect(page.getByText("Manager has been updated successfully.")).toBeVisible();
});