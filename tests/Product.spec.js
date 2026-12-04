const { test, expect } = require("@playwright/test");
test("leadzump log In page with valid credentials for multiple client", async ({ page }) => {
    test.setTimeout(120000);
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    // Dismiss cookies consent dialog to avoid element click interception issues later
    await page.getByRole('button', { name: 'Reject' }).click();
    await page.getByTitle('SIGN IN').first().click();
    await page.getByPlaceholder("Enter your email").fill("Leadzump123+N@gmail.com");
    await page.getByPlaceholder("Enter password").fill("Naga@444");

    await page.getByTitle("Sign in").last().click();
    await page.getByTitle("NAGEN2").click();
    await expect(page).toHaveTitle("Leadzump - Deals");
    await page.locator('[href="/products"]').click();
    /* await page.getByRole('button', { name: 'Add Product' }).click();
    await page.getByText('Basic information').click();
    await page.getByPlaceholder("Enter Product Name").fill("Test Product");
    await page.getByPlaceholder("Enter Product Description").fill('Test Product Description');
    await page.getByPlaceholder("Select Template").click();
    await page.getByRole('option', { name: 'Template-1' }).click();



    // Files paths
    const logoPath = 'C:\\Users\\Nagendra\\Downloads\\CodenameNammaMane_Img.jpg';
    const bannerPath = 'C:\\Users\\Nagendra\\Downloads\\CodenameNammaMane_Logo.jpg';

    // ✅ Upload Product Logo (first input)
    const fileChooserPromise1 = page.waitForEvent('filechooser');
    await page.getByText('Upload File').nth(0).click();
    const fileChooser1 = await fileChooserPromise1;
    await fileChooser1.setFiles(logoPath);

    await page.waitForTimeout(1000); // wait for upload to process and DOM to update

    // ✅ Upload Product Banner (second input)
    // After the first upload, the "Upload File" text for the first one disappears and gets replaced by the filename.
    // So the second "Upload File" button now becomes the first one available.
    const fileChooserPromise2 = page.waitForEvent('filechooser');
    // Using .first() since the first "Upload File" text is now the banner upload
    await page.getByText('Upload File').first().click();
    const fileChooser2 = await fileChooserPromise2;
    await fileChooser2.setFiles(bannerPath);

    // Optional: wait if upload takes time
    */
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/threeDots.svg"]').first().click();
    await page.locator('[id="4RZ8lDRDNE7sxG8Yj7oJrR"]').click();
    await page.waitForTimeout(5000);
    //await page.getByText("Deal Flow Management").waitFor({ state: 'visible' });
    await page.getByText("Deal Flow Management").click();
    /*await page.getByTitle("Add default rule").click();
    await page.getByPlaceholder("Select specific").click();
    await page.getByRole("option", { name: "Sales8 User8" }).click();
    await page.getByTitle("Save rule").click();
    await page.waitForTimeout(2000);*/

    // Wait for the "+ Add rule" button to be visible and let rules render in DOM
    await page.getByTitle("Add rule").waitFor({ state: 'visible' });
    await page.waitForTimeout(1000);

    // Clean up any existing "Fresh Rule" to keep the test idempotent and avoid "Add rule" being disabled
    const existingRules = page.locator('button', { hasText: 'Fresh Rule' });
    const count = await existingRules.count();
    for (let i = 0; i < count; i++) {
        const firstRule = existingRules.first();
        await firstRule.locator('img').last().click();
        await page.getByRole('button', { name: /delete|confirm|proceed/i }).click({ timeout: 1000 }).catch(() => { });
        await firstRule.waitFor({ state: 'detached', timeout: 5000 }).catch(() => { });
    }

    await page.getByTitle("Add rule").click();
    await page.getByPlaceholder("Enter rule name").fill("Fresh Rule");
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


    await expect(page.getByText("Rule created successfully.")).toBeVisible();
    console.log("Rule created successfully.");

    await page.getByTitle("Update product").click();
    await page.waitForTimeout(2000);
});