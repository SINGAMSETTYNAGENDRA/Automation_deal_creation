const { test, expect } = require("@playwright/test");

test("Forget Password", async ({ page }) => {
  await page.goto("https://dev.leadzump.ai/");
  await expect(page).toHaveTitle("Leadzump");

  // Sign in
  await page.getByTitle("SIGN IN").click();

  await page.getByPlaceholder("Write your email")
    .fill("Leadzump123+N@gmail.com");

  await page.locator('img[src*="send.svg"]').click();

  /* await page.getByPlaceholder("Enter your password")
     .fill("Naga@121");
 
   await page.getByTitle("Continue").click();
   await page.locator('[title="NAGEN2"]').click();
 */
  // Forgot password flow
  await page.getByTitle("Forgot your password?").click();

  const resetEmail = page.getByPlaceholder("Write your email");
  await expect(resetEmail).toBeVisible();
  await resetEmail.fill("Leadzump123+N@gmail.com");

  await page.locator('img[src*="send.svg"]').click();
  await page.locator('[title="NAGEN2"]').click();

  // OTP
  const otp = "111111";
  const otpInputs = page.locator('input[name="otp"]');

  for (let i = 0; i < otp.length; i++) {
    await otpInputs.nth(i).fill(otp[i]);
  }

  // New password fields
  await page.getByPlaceholder("Enter your password")
    .fill("Naga@120");

  await page.getByPlaceholder("Enter confirm password")
    .fill("Naga@120");

  // Set Password
  const setPasswordBtn = page.getByRole("button", { name: "Set Password" });
  await expect(setPasswordBtn).toBeEnabled();
  setPasswordBtn.click(),

    await page.locator('[title="Continue to Sign in"]').click();
  // Wait until redirected to login
  const loginEmail = page.getByPlaceholder("Write your email");
  await expect(loginEmail).toBeVisible();

  // Login again
  await loginEmail.fill("Leadzump123+N@gmail.com");
  await page.getByPlaceholder("Enter your password").fill("Naga@120");
  await page.getByTitle("Continue").click();

  await expect(page).toHaveTitle("Leadzump - Deals");
});
