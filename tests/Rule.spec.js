const { test, expect } = require("@playwright/test");

test("Rule", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    await expect(page).toHaveTitle("Leadzump");
    await page.getByTitle('SIGN IN').first().click();
    await page.getByPlaceholder("Enter your email").fill("Leadzump123+N@gmail.com");
    await page.getByPlaceholder("Enter password").fill("Naga@442");

    await page.getByTitle("Sign in").last().click();
    await page.getByTitle("NAGEN2").click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[href="/products"]').click();
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/threeDots.svg"]').last().click();
    await page.locator('[id="4RZ8lDRDNE7sxG8Yj7oJrR"]').click();

    //await page.getByText('Basic information').click();
    // Click "Deal Flow Management" tab instead of Update & Next
    await page.getByText("Deal Flow Management").click();
    await page.locator('[title="Add rule"]').click();

    // Add an assertion to actually wait for the modal/overlay to appear
    await expect(page.getByText("Add Rule").first()).toBeVisible();

    await page.locator('[placeholder="Enter rule name"]').fill("Fresh Rule");
    await page.getByPlaceholder("Select a stage").click();
    await page.getByRole('option', { name: 'Booking' }).click();
    await page.locator('[class="_knob "]').click();
    await page.getByTitle('Add condition').click();
    await page.getByPlaceholder("Select a field").click();
    await page.getByRole('option', { name: 'source' }).first().click();
    await page.getByPlaceholder("Select a value").click();
    await page.getByRole('option', { name: 'Social Media' }).click();
    await page.getByTitle('Add condition').click();
    await page.getByPlaceholder("Select a field").last().click();
    await page.getByRole('option', { name: 'source' }).first().click();
    await page.getByPlaceholder("Select a value").last().click();
    await page.getByRole('option', { name: 'Social Media' }).click();
    await page.getByPlaceholder("Select specific").click();
    await page.getByRole('option', { name: 'Sales8 User8' }).click();

    await page.getByTitle("Save rule").click();

    // Wait for the success message to appear
    await expect(page.getByText("Rule updated successfully.")).toBeVisible();
    console.log("Rule updated successfully.");
});
