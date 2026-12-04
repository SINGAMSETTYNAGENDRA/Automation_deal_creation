const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/");
    await expect(page).toHaveTitle("Leadzump");

    await page.getByTitle("SIGN IN").first().click();
});

test("Valid Login", async ({ page }) => {

    await page.getByPlaceholder("Enter your email")
        .fill("Leadzump123+N@gmail.com");

    await page.getByPlaceholder("Enter password")
        .fill("Naga@444");

    await page.getByTitle("Sign in").last().click();

    await page.getByTitle("NAGEN2").click();

    await expect(page).toHaveTitle("Leadzump - Deals");
});

test("Invalid Login", async ({ page }) => {

    await page.getByPlaceholder("Enter your email")
        .fill("Leadzump123+N@gmail.com");

    await page.getByPlaceholder("Enter password")
        .fill("Naga@442");


    await page.getByTitle("Sign in").last().click();

    await page.getByTitle("NAGEN2").click();

    console.log(await page.getByText("Wrong Password").textContent());
});

test("Empty Field Validation", async ({ page }) => {

    //await page.getByTitle("Sign in").last().click();
    await page.getByRole('button', { name: ' Sign in ' }).click()

    console.log(await page.getByText("Some of the fields have validation errors").textContent());

});

test("Forgot Password", async ({ page }) => {

    await page.getByTitle("Forgot password?").click();

    await page.getByPlaceholder("Enter your email")
        .fill("Leadzump123@gmail.com");

    await page.getByTitle("Send OTP").click();

    await page.getByTitle("BUSIN13").click();

    await page.locator('[name="t_6nQwkSiUVUWQzjiGnKaOr8"]')
        .fill("111111");

    await page.getByPlaceholder("Enter password").first()
        .fill("Naga@369");

    await page.getByPlaceholder("Enter password").last()
        .fill("Naga@369");

    await page.getByTitle("Change password").click();

    console.log(await page.getByText("Password has been changed successfully").textContent());
});

test("Unsuccessful Forgot Password", async ({ page }) => {

    await page.getByTitle("Forgot password?").click();

    await page.getByPlaceholder("Enter your email")
        .fill("Leadzump123+N@gmail.com");

    await page.getByTitle("Send OTP").click();

    await page.getByTitle("NAGEN2").click();

    await page.locator('[name="t_6nQwkSiUVUWQzjiGnKaOr8"]')
        .fill("111111");

    await page.getByPlaceholder("Enter password").first()
        .fill("Naga@442");

    await page.getByPlaceholder("Enter password").last()
        .fill("Naga@442");

    await page.getByTitle("Change password").click();

    console.log(
        await page.getByText(
            "Your new Password cannot be the same as your previous "
        ).textContent()
    );
});


test("Valid Sign Up flow", async ({ page }) => {
    await page.waitForTimeout(2000);
    await page.getByTitle("Sign Up").last().click();
    await page.getByPlaceholder("Enter your first name").fill("Naveen");
    await page.getByPlaceholder("Enter your last name").fill("A");
    await page.getByPlaceholder("Enter your email").fill("Naveen+pooji@A.com");
    await page.getByTitle("Submit").click();
    await page.locator('[name="t_3Px9cPjvWaU8l3v3QfuF8G"]').fill("111111");
    await page.getByPlaceholder('Enter password').fill("Naga@123");
    await page.getByTitle("Sign up").last().click();
    console.log(await page.getByText("Account created successfully.").textContent())

    await expect(page).toHaveTitle("Leadzump - Deals");
});


test("exist email id Sign Up flow", async ({ page }) => {
    await page.waitForTimeout(2000);
    await page.getByTitle("Sign Up").last().click();
    await page.getByPlaceholder("Enter your first name").fill("Naveen");
    await page.getByPlaceholder("Enter your last name").fill("A");
    await page.getByPlaceholder("Enter your email").fill("NaveenG@A.com");
    await page.getByTitle("Submit").click();
    console.log(await page.getByText("Account already exists. Please sign in").textContent());
    await page.getByTitle("Sign in").last().click();
    await page.getByPlaceholder("Enter your email")
        .fill("NaveenG@A.com");

    await page.getByPlaceholder("Enter password")
        .fill("Naga@123");

    await page.getByTitle("Sign in").last().click();




});

test("Invalid Sign Up flow", async ({ page }) => {
    await page.waitForTimeout(2000);
    await page.getByTitle("Sign Up").last().click();
    await page.getByPlaceholder("Enter your first name").fill("Naveen");
    await page.getByPlaceholder("Enter your last name").fill("A");
    await page.getByPlaceholder("Enter your email").fill("Naveen+K@A.com");
    await page.getByTitle("Submit").click();
    await page.locator('[name="t_3Px9cPjvWaU8l3v3QfuF8G"]').fill("111111");
    await page.getByPlaceholder('Enter password').fill("Naga@nag");
    await page.locator('[id="6ikDLefINtN5G9rosmqWu9"]').isVisible();
    console.log('Unable to click sign in button');
    //await page.getByTitle("Sign up").last().click();
    //console.log(await page.getByText("Some of the fields have validation errors").textContent());
});