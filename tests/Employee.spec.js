const { test, expect } = require("@playwright/test");

test("Invite User", async ({ page }) => {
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
    await page.locator('[href="/organizationManagement"]').click();
    await page.getByText("Department").click();
    await page.getByText("Designation").click();
    await page.getByText('Employees').click();
    await page.getByTitle("Add employee").click();
    await page.getByPlaceholder("Enter first name").fill("Test");
    await page.getByPlaceholder("Enter last name").fill("User");
    await page.getByPlaceholder("Enter email id").fill("Leadzump111@gmail.com");
    await page.getByPlaceholder("Select designation").click();
    await page.getByRole('option', { name: 'des33' }).click();

    await page.getByPlaceholder("Select reporting").click();
    await page.getByRole('option', { name: 'Lead6 sales6' }).click();
    await page.getByTitle("Save").click()
;
});