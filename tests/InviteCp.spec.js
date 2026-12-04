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
    await page.locator('[href="/businessPartners"]').click();
    await page.locator('[title="Invite CP"]').filter({ visible: true }).click();

    await page.locator("#t_6fh4KKTwRSEBd90sJ9OSty").fill("New test");
    await page.locator("#t_PMpR7LZLObyoAJMHaWR7K").fill("CP");

    await page.locator("#t_5cm1DAkJPVah7n2kQssaN3").fill("9977776652");
    await page.locator("#t_7I5hdG7hvNOSTQbdz0dmDw").fill("Leadzump123+naagggg@gmail.com");
    //await page.locator('[placeholder="Please select channel partner type"]').last().click();
    // await page.getByRole('option', { name: 'Firm' }).click();
    await page.locator('[placeholder="Please select Manager"]').last().click();
    await page.getByRole('option', { name: 'Test 1 User' }).click();
    await page.locator('[title="Send Invite"]').filter({ visible: true }).click();
    const cc = await page.locator('[title="Invite has been sent successfully!"]').textContent();
    console.log(cc, "for newlly created cp");
});