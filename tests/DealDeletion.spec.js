const { test, expect } = require("@playwright/test");

test("Deal Deletion Test", async ({ page }) => {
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
    await page.locator('[href="/deals"]').click();
    await page.locator('[class="comp compIcon _icon _default _primary  fa fa-solid fa-ellipsis-vertical"]').last().click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByText("Deal Sucessfully Deleted");
    await page.waitForTimeout(5000);


});