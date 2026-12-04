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
    //console.log(await page.title());
    // await expect(page).toHaveTitle("Leadzump - Deals");
    await page.locator('[href="/settings"]').click();
    await page.getByTitle("Users").click();
    await page.locator('[title="Invite user"]').click();
    await page.getByPlaceholder("Enter first name ").fill("Test");
    await page.getByPlaceholder("Enter last name").fill("User");
    await page.getByPlaceholder("Enter email id").fill("Leadzump123+dpsdj@gmail.com");
    await page.getByPlaceholder("Enter phone number").fill("7655550565");
    await page.getByPlaceholder("Select a profile").click();
    await page.getByRole('option', { name: 'BP Profile' }).click();

    await page.getByPlaceholder("Select designation").click();
    await page.getByRole('option', { name: 'des33' }).click();
    await page.getByPlaceholder("Select reporting to").click();
    await page.getByRole('option', { name: 'Sales8 User8' }).click();
    await page.getByTitle("Send invitation").click();
    const cc = await page.locator('[title="Invite has been sent successfully!"]').textContent();
    console.log(cc, "Invitation Sent To User");

});