const { test, expect } = require("@playwright/test");
test("leadzump log In page with valid credentials for multiple client", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.getByTitle('SIGN IN').first().click();
    await page.getByPlaceholder("Enter your email").fill("Leadzump123+N@gmail.com");
    await page.getByPlaceholder("Enter password").fill("Naga@442");

    await page.getByTitle("Sign in").last().click();
    await page.getByTitle("NAGEN2").click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title="Add deal"]').first().click();
    await page.locator("#t_5dYcIvUceQxBDsEz6PWY1U").fill("Niteesh");
    await page.locator("#t_27khaxwmkq94VhgUWATIyr").fill("9867988888");
    await page.locator("#t_6cX2uxBXKOor4stqgi2DJ6").fill("Leadzump123+99n@gmail.com");
    await page.locator('[placeholder="Select Product"]').first().click();
    //await page.locator('div:has-text("Product*")').locator('text=test').click();
    await page.getByRole('option', { name: 'test' }).click();
    await page.locator('[placeholder="Select Source"]').click();
    //await page.locator('div:has-text("Source*")').locator('text=Referral').first().click();
    await page.getByRole('option', { name: 'Social Media' }).click();
    await page.getByPlaceholder("Select Sub Source").click();
    await page.getByRole('option', { name: 'Facebook' }).first().click();
    await page.locator('[title="Save deal"]').click();
    const dc = await page.getByText("Deal is added sucessfully").textContent();
    console.log(dc, "for newly created deal");
});