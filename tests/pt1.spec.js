const { test, expect } = require('@playwright/test');

test.describe('Leadzump Login Page - All Scenarios Using If Else', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('https://stage.leadzump.ai');

    });

    test('Complete Login Page Validation', async ({ page }) => {

        // =========================================
        // 1. Verify Login Popup
        // =========================================

        const signinPopup = page.getByTitle('SIGN IN');

        if (await signinPopup.isVisible()) {

            console.log('✅ sign in popup is visible');

        } else {

            console.log('❌ Sign in popup is NOT visible');

        }

        // =========================================
        // 2. Verify Email Field
        // =========================================

        const emailField = page.getByPlaceholder('Enter your email');

        if (await emailField.isVisible()) {

            console.log('✅ Email field is visible');

            await emailField.fill('Leadzump123+N@gmail.com');

        } else {

            console.log('❌ Email field is NOT visible');

        }

        // =========================================
        // 3. Verify Password Field
        // =========================================

        const passwordField = page.getByPlaceholder('Enter password');

        if (await passwordField.isVisible()) {

            console.log('✅ Password field is visible');

            await passwordField.fill('Naga@444');

        } else {

            console.log('❌ Password field is NOT visible');

        }

        // =========================================
        // 4. Verify Google Login Button
        // =========================================

        const googleButton = page.getByTitle('Continue with Google');

        if (await googleButton.isVisible()) {

            console.log('✅ Google login button is visible');

        } else {

            console.log('❌ Google login button is NOT visible');

        }

        // =========================================
        // 5. Verify Facebook Login Button
        // =========================================

        const facebookButton = page.getByTitle('Continue with Facebook');

        if (await facebookButton.isVisible()) {

            console.log('✅ Facebook login button is visible');

        } else {

            console.log('❌ Facebook login button is NOT visible');

        }

        // =========================================
        // 6. Verify Forgot Password Link
        // =========================================

        const forgotPassword = page.getByTitle('Forgot password?');

        if (await forgotPassword.isVisible()) {

            console.log('✅ Forgot password link is visible');

        } else {

            console.log('❌ Forgot password link is NOT visible');

        }

        // =========================================
        // 7. Verify Sign Up Link
        // =========================================

        const signUp = page.getByTitle('Sign Up');

        if (await signUp.isVisible()) {

            console.log('✅ Sign Up link is visible');

        } else {

            console.log('❌ Sign Up link is NOT visible');

        }

        // =========================================
        // 8. Verify Sign In Button
        // =========================================

        const signInButton = page.getByTitle('Sign in');

        if (await signInButton.isVisible()) {

            console.log('✅ Sign In button is visible');

        } else {

            console.log('❌ Sign In button is NOT visible');

        }

        // =========================================
        // 9. Check Sign In Button Enabled
        // =========================================

        if (await signInButton.isEnabled()) {

            console.log('✅ Sign In button is enabled');

        } else {

            console.log('❌ Sign In button is disabled');

        }

        // =========================================
        // 10. Login Scenario
        // =========================================

        if (
            await emailField.isVisible() &&
            await passwordField.isVisible()
        ) {

            await emailField.fill('Leadzump123+N@gmail.com');

            await passwordField.fill('Naga@442');

            await signInButton.click();

            console.log('✅ Login button clicked');

        } else {

            console.log('❌ Login fields are missing');

        }

        // =========================================
        // 11. Invalid Login Scenario
        // =========================================

        await page.goto('https://stage.leadzump.ai');

        if (
            await emailField.isVisible() &&
            await passwordField.isVisible()
        ) {

            await emailField.fill('wrong@gmail.com');

            await passwordField.fill('wrong123');

            await signInButton.click();

            console.log('✅ Invalid login attempted');

        } else {

            console.log('❌ Unable to perform invalid login');

        }

        // =========================================
        // 12. Empty Field Validation
        // =========================================

        await page.goto('https://stage.leadzump.ai');

        if (await signInButton.isVisible()) {

            await signInButton.click();

            console.log('✅ Empty login validation checked');

        } else {

            console.log('❌ Sign In button missing');

        }

        // =========================================
        // 13. Invalid Email Format
        // =========================================

        await page.goto('https://stage.leadzump.ai');

        if (await emailField.isVisible()) {

            await emailField.fill('abc');

            await passwordField.fill('Admin123');

            await signInButton.click();

            console.log('✅ Invalid email format tested');

        } else {

            console.log('❌ Email field not found');

        }

        // =========================================
        // 14. Password Eye Icon Scenario
        // =========================================

        const eyeIcon = page.locator('svg').last();

        if (await eyeIcon.isVisible()) {

            await eyeIcon.click();

            console.log('✅ Password eye icon clicked');

        } else {

            console.log('❌ Eye icon not visible');

        }

        // =========================================
        // 15. Forgot Password Navigation
        // =========================================

        await page.goto('https://stage.leadzump.ai');

        if (await forgotPassword.isVisible()) {

            await forgotPassword.click();

            console.log('✅ Forgot password clicked');

        } else {

            console.log('❌ Forgot password link missing');

        }

        // =========================================
        // 16. Sign Up Navigation
        // =========================================

        await page.goto('https://stage.leadzump.ai');

        if (await signUp.isVisible()) {

            await signUp.click();

            console.log('✅ Sign Up clicked');

        } else {

            console.log('❌ Sign Up link missing');

        }

        // =========================================
        // 17. Close Popup Scenario
        // =========================================

        await page.goto('https://stage.leadzump.ai');

        const closeIcon = page.locator('svg').first();

        if (await closeIcon.isVisible()) {

            await closeIcon.click();

            console.log('✅ Popup closed');

        } else {

            console.log('❌ Close icon not visible');

        }

        // =========================================
        // 18. Enter Key Login Scenario
        // =========================================

        await page.goto('https://stage.leadzump.ai');

        if (
            await emailField.isVisible() &&
            await passwordField.isVisible()
        ) {

            await emailField.fill('admin@gmail.com');

            await passwordField.fill('Admin123');

            await page.keyboard.press('Enter');

            console.log('✅ Login attempted using Enter key');

        } else {

            console.log('❌ Login fields unavailable');

        }

        // =========================================
        // 19. Verify Page Title
        // =========================================

        const pageTitle = await page.title();

        if (pageTitle.includes('Leadzump')) {

            console.log('✅ Correct page title');

        } else {

            console.log('❌ Incorrect page title');

        }

        // =========================================
        // 20. Final Validation
        // =========================================

        if (await page.locator('body').isVisible()) {

            console.log('✅ Page loaded successfully');

        } else {

            console.log('❌ Page load failed');

        }

    });

});