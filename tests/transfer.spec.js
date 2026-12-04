const { test, expect } = require("@playwright/test");

test("Invite Channel Partner", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title = "SIGN IN"]').click();
    await page.locator("#t_2cyHJJAsv9y1RFiAXf8uMv").fill("shivamekala001+adminTest@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();

    await page.locator('[type="password"]').fill("Shiva@123");
    await page.locator('[title="Continue"]').click();
    //await page.locator('[title="NAGEN2"]').click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump - Deals");
    await page.locator('[href="/businessPartners"]').click();
    await page.getByTitle("Transfer CP").click();
    await page.getByPlaceholder("Select").first().click();
    await page.getByRole('option', { name: 'Kowshik D' }).click();
    await page.getByPlaceholder("Select").last().click();
    await page.getByRole('option', { name: 'New test User Prof' }).click();
    //await page.getByText('If the checkbox is selected, the new CPM will be added as a Co-CPM, and both will manage the CP.').click();
    await page.getByText('Proceed').click();
});
