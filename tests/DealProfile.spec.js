const { test, expect } = require("@playwright/test");
test("Deal Profile Page", async ({ page }) => {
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
    await page.locator('[id="3ZdjUQ40n4jRmCvvu36wH4"]').first().click();
    await page.locator('[title="Add bio"]').click();
    await page.locator('[style="gap: 0.35vw;"]').first().fill("Deal Bio");
    await page.locator('[style="color: rgb(52, 168, 83)"]').click();
    await page.locator('[id="19CjSCz5GHrYc9fqu43enz"]').click();
    await page.getByRole('option', { name: 'Visit' }).click();
    await page.locator('[placeholder="Enter comment"]').fill("Visit");

    await page.locator('[placeholder="Select status"]').click();
    await page.getByRole('option', { name: 'Follow up' }).click();
    await page.locator('[id="1yf7zsGpUuNAIVYuTOpQG7"]').click();
    await page.locator('[id="t_7dAdWZNr8XcWqYVvBLgy31"]').fill("New Task");
    await page.locator('[title="Save"]').first().click();
});