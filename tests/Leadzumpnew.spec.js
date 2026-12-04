const { test, expect } = require("@playwright/test");

test("Deal profile", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title="SIGN IN"]').first().click();
    await page.locator("#t_2cyHJJAsv9y1RFiAXf8uMv").fill("leadzump123+N@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();

    await page.locator('[type="password"]').fill("Naga@007");
    await page.locator('[title="Continue"]').click();
    await page.locator('[title="NAGEN2"]').click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump - Deals");
    await page.locator('[href="/dashboard"]').click();
    await page.getByText("Deal Dashboard").click();
    await page.getByText("CP Dashboard").click();
    await page.locator('[href="/deals"]').click();
    await page.getByPlaceholder("Search by name or phone or id").fill("deal");
    await page.keyboard.press('Enter');
    //await page.getByTitle("Filters").click();
    // await page.getByText('Apply Filter').first().click();
    await page.getByText('Test Deal12').click();
});


test.only("Manager Update", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title="SIGN IN"]').first().click();
    await page.locator("#t_2cyHJJAsv9y1RFiAXf8uMv").fill("leadzump123+N@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    await page.locator('[type="password"]').fill("Naga@007");
    await page.locator('[title="Continue"]').click();
    await page.locator('[title="NAGEN2"]').click();
    await page.locator('[href="/businessPartners"]').click();
    await page.getByPlaceholder("Search by name or phone").fill("7544334479");
    await page.keyboard.press('Enter');
    await page.getByText("Dummy CP").click();
    await page.locator('[name="6dMprh4jlj5gdts7eSrirV"]').click();
    await page.getByRole('option', { name: 'Sales9 User9' }).click();
    await expect(page.getByText("Manager has been updated successfully.")).toBeVisible();
}); 