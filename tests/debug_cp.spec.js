const { test, expect } = require("@playwright/test");
const fs = require('fs');

test("Debug CP Profile", async ({ page }) => {
    test.setTimeout(60000);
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

    // Click on the Dummy CP heading and capture the new tab if it opens one
    try {
        const [newPage] = await Promise.all([
            page.context().waitForEvent('page', { timeout: 10000 }),
            page.getByRole('heading', { name: 'Dummy CP' }).click()
        ]);
        await newPage.waitForLoadState();
        await newPage.waitForTimeout(3000);
        fs.writeFileSync('cp_profile_dom.html', await newPage.content());
        console.log("Saved NEW PAGE DOM to cp_profile_dom.html");
    } catch (e) {
        // If it didn't open a new page, maybe it navigated in the same page
        await page.waitForTimeout(3000);
        fs.writeFileSync('cp_profile_dom.html', await page.content());
        console.log("Saved CURRENT PAGE DOM to cp_profile_dom.html");
    }
});
