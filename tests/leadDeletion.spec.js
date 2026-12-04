const { test, expect } = require("@playwright/test");
test("leadzump log In page with valid credentials for multiple client", async ({ page }) => {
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
    await page.locator('[href="/leads"]').click();
    //  await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/crm ai/PrimaryDots.svg"]').first().click();
    await page.locator('[id="1vH6qx84CghO7vd9GBqCSg"]').first().click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByText('Delete account').click();
    await page.getByTitle('Proceed to delete').click();
    await page.getByText("Account has been deleted successfully.").click();

});
