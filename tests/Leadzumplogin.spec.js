const { test, expect } = require("@playwright/test");
test("leadzump log In page with valid credentials", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title = "SIGN IN"]').click();
    await page.locator("#t_2cyHJJAsv9y1RFiAXf8uMv").fill("leadzump123@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    await page.locator('[type="password"]').fill("Naga@007");
    await page.locator('[title="Continue"]').click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump - Deals");
});

test("leadzump log In page with valid credentials for multiple client's", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title = "SIGN IN"]').click();
    await page.locator("#t_2cyHJJAsv9y1RFiAXf8uMv").fill("leadzump123+N@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    await page.locator('[type="password"]').fill("Naga@122");
    await page.locator('[title="Continue"]').click();
    await page.locator('[title="NAGEN2"]').click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump - Deals");
});

test("leadzump log In with invalid credentials with multiple client account's", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title = "SIGN IN"]').click();
    await page.locator("#t_2cyHJJAsv9y1RFiAXf8uMv").fill("leadzump123+N@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    await page.locator('[type="password"]').fill("Naga@111");
    await page.locator('[title="Continue"]').click();
    await page.locator('[title="NAGEN2"]').click();
    console.log(await page.locator("[title*='Incorrect']").textContent());
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
});

test("leadzump log In with invalid credentials", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title = "SIGN IN"]').click();
    await page.locator("#t_2cyHJJAsv9y1RFiAXf8uMv").fill("leadzump123@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    await page.locator('[type="password"]').fill("Naga@005");
    await page.locator('[title="Continue"]').click();
    console.log(await page.locator("[title*='Incorrect']").textContent());
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
});

test.only("Forget Password", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump");
    await page.locator('[title = "SIGN IN"]').click();
    await page.getByPlaceholder("Write your email").fill("Leadzump123@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    /* await page.locator('[type="password"]').fill("Naga@005");
     await page.locator('[title="Continue"]').click();
     console.log(await page.locator("[title*='Incorrect']").textContent());
     console.log(await page.title());
     await expect(page).toHaveTitle("Leadzump"); */
    await page.locator('[title="Forgot your password?"]').click();
    const emailInput = page.getByPlaceholder('Write your email');
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toBeEnabled();
    await emailInput.fill("Leadzump123@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    await page.locator('[title="BUSIN13"]').click();

    const otp = "111111";

    const otpInputs = page.locator('input[name="otp"]');

    for (let i = 0; i < otp.length; i++) {
        await otpInputs.nth(i).fill(otp[i]);
    }
    await page.getByPlaceholder('Enter your password').fill('Naga@011');
    await page.waitForTimeout(2000);
    await page.locator("(//img[@alt='Image'])[6]").click();
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Enter confirm password').fill('Naga@011');
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Set Password' }).click();
    await page.getByText("Continue to Sign in").click();

    await page.getByPlaceholder("Write your email").fill("Leadzump123@gmail.com");
    await page.locator('[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/global/send.svg"]').click();
    await page.getByPlaceholder('Enter your password').fill("Naga@011");
    await page.locator('[title="Continue"]').click();
    await page.getByTitle("BUSIN13").click();
    console.log(await page.title());
    await expect(page).toHaveTitle("Leadzump - Deals");
});
