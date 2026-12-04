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
    await expect(page).toHaveTitle("Leadzump - Deals");
    await page.locator('[href="/deals"]').click();
    await page.locator('td.compTableColumn:has-text("test User")').first().click();
    //await page.waitForTimeout(5000);

    // Handle different popups based on deal status
    const reopenPopup = page.locator('text=Re-open Deal').first(); // Expired deal popup
    const assigneePopup = page.locator('text=Change assignee'); // Active deal popup

    if (await reopenPopup.isVisible()) {
        console.log('Deal is expired - Reopen popup opened');

        // Handle reopen popup actions
        await page.getByPlaceholder('Enter comment').first().fill("Deal Re-Open");
        await page.getByTitle("Re open deal").first().click();
        await page.getByText("Deal Has Been Sucessfully Reopened");
        /*await page.getByText("Add bio").last().click();
        await page.locator('[name="2y4DSFTLfBKhTAKKEuvcOE"]').click();
        await page.getByRole('option', { name: 'Sales10 User10' }).click();
        await page.getByPlaceholder('Enter comment').fill("deal Transfer");
        await page.getByTitle("Save").click();

        await page.waitForTimeout(5000);
*/

    } else if (await assigneePopup.isVisible()) {
        console.log('Deal is active - Assignee change popup opened');

        // Handle assignee change actions
        await page.getByPlaceholder('Select assignee').click();
        await page.getByRole('option', { name: 'Sales10 User10' }).click();
        await page.getByPlaceholder('Enter comment').fill("deal Transfer");
        await page.getByTitle("Save").click();
        await page.getByText("Deal Transfer Sucessfully");
        //await page.waitForTimeout(5000);

    } else {
        console.log('No popup appeared');
    }


});