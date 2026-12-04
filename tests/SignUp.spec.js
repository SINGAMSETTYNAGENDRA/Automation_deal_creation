const { test, expect } = require("@playwright/test");
test("leadzump log In page with valid credentials for multiple client", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title = "SIGN UP"]').click();
    await page.getByPlaceholder("Enter your first name").fill("Naveen");
    await page.getByPlaceholder("Enter your last name").fill("A");
    await page.getByPlaceholder("Enter your email").fill("Naveen@A.com");
    await page.getByRole(button, "Submit").click();

    await page.getByTitle("Send OTP").click();
    await page.locator('[name="t_3Px9cPjvWaU8l3v3QfuF8G"]').fill("111111");
    await page.getByPlaceholder("Enter password").fill("Naga@123");
    await page.waitForTimeout(5000);
    await page.title("Sign up").first().click();

    await expect(page).toHaveTitle("Leadzump - Deals");

    console.log(await page.title());
    
});