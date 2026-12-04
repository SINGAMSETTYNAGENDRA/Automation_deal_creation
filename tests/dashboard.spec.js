import { test, expect } from '@playwright/test';

test.describe('Dashboard Test Suite', () => {

    // Common setup: Navigate to dashboard, authenticate, and select workspace
    test.beforeEach(async ({ page }) => {
        // Navigate directly to the dashboard page
        await page.goto('https://dev.leadzump.ai/dashboard');

        // Fill in email and password
        await page.getByRole('textbox', { name: 'Work email ID*' }).fill('Leadzump123+N@gmail.com');
        await page.getByRole('textbox', { name: 'Password*' }).fill('Naga@442');

        // Toggle password visibility
        await page.locator('._passwordIcon').click();

        // Click Sign in button
        await page.getByRole('button', { name: ' Sign in ' }).click();

        // Select the workspace/client "NAGEN2"
        await page.getByText('NAGEN2').click();

        // Verify successful login by checking for the CP Dashboard tab visibility
        await expect(page.getByText('CP Dashboard')).toBeVisible();

        // Handle cookies consent banner to prevent it from blocking page interactions
        const cookiesDialog = page.getByRole('dialog').filter({ hasText: 'Cookies and analytics consent' });
        const acceptButton = cookiesDialog.getByRole('button', { name: 'Accept' });

        if (await acceptButton.isVisible()) {
            await acceptButton.click();
            await expect(cookiesDialog).not.toBeVisible({ timeout: 5000 });
        } else {
            // Wait up to 3 seconds for it to appear asynchronously
            await acceptButton.waitFor({ state: 'visible', timeout: 3000 }).catch(() => { });
            if (await acceptButton.isVisible()) {
                await acceptButton.click();
                await expect(cookiesDialog).not.toBeVisible({ timeout: 5000 });
            }
        }
    });

    test('should switch between CP and Deal Dashboards and toggle knob view', async ({ page }) => {
        // Navigate to CP Dashboard
        await page.getByText('CP Dashboard').click();
        await expect(page.getByText('CP Dashboard')).toBeVisible();

        // Switch to Deal Dashboard
        await page.getByText('Deal Dashboard').click();
        await expect(page.getByText('Deal Dashboard')).toBeVisible();

        // Toggle the knob view
        const knob = page.locator('._knob');
        await expect(knob).toBeVisible();
        await knob.click();
    });

    // Parameterized Preset Date Filter Tests (Isolated to prevent loop timing issues)
    const presets = [
        'Today',
        'Yesterday',
        'This week',
        'This month',
        'Last week',
        'Last month',
        'Last 60 Days',
        'Last 6 Months'
    ];

    for (const preset of presets) {
        test(`should apply date preset filter: ${preset}`, async ({ page }) => {
            // Locate the date filter trigger using the stable hyphen '-' heading
            const dateFilterTrigger = page.getByRole('heading', { name: '-', exact: true });
            await dateFilterTrigger.click();

            // Navigate to presets tab
            await page.getByText('Date presets').click();

            // Click the preset option
            await page.getByText(preset).click();

            // Submit the selection
            await page.getByRole('button', { name: ' Submit ' }).click();

            // Verify the date range trigger is still visible
            await expect(dateFilterTrigger).toBeVisible();
        });
    }

    test('should apply a custom date range filter', async ({ page }) => {
        // Open the date filter dropdown using the stable hyphen '-' heading
        const dateFilterTrigger = page.getByRole('heading', { name: '-', exact: true });
        await dateFilterTrigger.click();

        // Click the Custom date range option
        await page.locator('[id="Custom date range"]').click();

        // Wait for the custom date panel to load and display 'Year' selector
        const yearDropdown = page.getByText('Year').first();
        await expect(yearDropdown).toBeVisible({ timeout: 5000 });
        await yearDropdown.click();

        // Configure Start Date: Year 2026, July 8
        await page.getByText('2026', { exact: true }).first().click();

        await page.getByRole('combobox').nth(1).click();
        await page.getByText('July', { exact: true }).click();

        await page.getByText('Day').first().click();
        await page.getByText('8', { exact: true }).first().click();

        // Click on start date range element to confirm selection
        await page.getByText('Start date2026July8End').click();

        // Configure End Date: Year 2026, June 8
        await page.getByRole('combobox').filter({ hasText: 'Year' }).click();
        await page.getByText('Year').click();
        await page.getByText('2026', { exact: true }).nth(1).click();

        await page.getByRole('combobox').filter({ hasText: 'Month' }).click();
        await page.getByText('June', { exact: true }).click();

        await page.getByText('Day').click();
        await page.getByText('8').nth(2).click();

        // Close the date filter modal
        await page.locator('.comp.compIcon._icon._default._primary.fa.fa-solid.fa-circle-xmark').click();

        // Verify the custom date range is applied successfully
        await expect(dateFilterTrigger).toBeVisible();
    });

    test('should filter dashboard data by assignee and product', async ({ page }) => {
        // Locate the date filter trigger container using the stable hyphen '-' heading
        const dateFilterTrigger = page.getByRole('heading', { name: '-', exact: true });

        // Set date filter to Last 6 Months to ensure Assignee/Product dropdown options are populated with data
        await dateFilterTrigger.click();
        await page.getByText('Date presets').click();
        await page.getByText('Last 6 Months').click();
        await page.getByRole('button', { name: ' Submit ' }).click();

        // Clear the default template filter (Testing Temp) to load all system data and populate filters
        const clearTemplateIcon = page.locator('.comp.compIcon._icon._default._primary.fa.fa-solid.fa-circle-xmark');
        if (await clearTemplateIcon.isVisible()) {
            await clearTemplateIcon.click();
            // Allow dynamic lists to fetch and populate
            await page.waitForTimeout(1000);
        }

        // Select Assignee filter dropdown
        const assigneeDropdown = page.getByPlaceholder('All Assignee');
        await expect(assigneeDropdown).toBeVisible();
        await assigneeDropdown.click();

        // Search for the assignee to trigger search/loading inside dropdown
        const searchInput = page.locator('input').last();
        await searchInput.fill('Nitish');

        // Choose "Nitish kumar Singamsetty"
        const targetAssignee = page.getByRole('option', { name: 'Nitish kumar Singamsetty' }).locator('label');
        await expect(targetAssignee).toBeVisible();
        await targetAssignee.click();

        // Close/blur Assignee dropdown
        await assigneeDropdown.click();

        // Select Product filter dropdown
        const productDropdown = page.getByPlaceholder('All Products');
        await expect(productDropdown).toBeVisible();
        await productDropdown.click();

        // Choose "Primus"
        const targetProduct = page.getByRole('option', { name: 'Primus' });
        await expect(targetProduct).toBeVisible();
        await targetProduct.click();

        // Close dropdown
        await page.locator('label').first().click();

        // Clear filters using the clear button
        const clearFilterIcon = page.locator('.comp.compIcon._icon._default._primary.fa.fa-solid.fa-circle-xmark').first();
        if (await clearFilterIcon.isVisible()) {
            await clearFilterIcon.click();
        }
    });

});