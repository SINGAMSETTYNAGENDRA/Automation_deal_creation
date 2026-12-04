import { test, expect } from '@playwright/test';

test.describe('LeadZump Dashboard Tests', () => {

    test.beforeEach(async ({ page }) => {

        // Open Dashboard
        await page.goto('https://dev.leadzump.ai/dashboard');

        // If login is required, perform login here
        await page.getByPlaceholder('Email').fill('leadzump123+N@gmail.com');
        await page.getByPlaceholder('Password').fill('Naga@442');
        await page.getByRole('button', { name: 'Sign In' }).nth(1).click();
        await page.getByRole('button', { name: 'NAGEN2' }).first().click();

        await expect(
            page.getByText('Dashboard', { exact: true }).first()
        ).toBeVisible();
    });


    // --------------------------------------------------
    // TC01 - Verify Dashboard Page
    // --------------------------------------------------

    test('TC01 - Verify Dashboard page is displayed', async ({ page }) => {

        await expect(
            page.getByText('Dashboard', { exact: true }).first()
        ).toBeVisible();

        await expect(
            page.getByText('Deal Dashboard', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText('CP Dashboard', { exact: true })
        ).toBeVisible();
    });


    // --------------------------------------------------
    // TC02 - Verify Deal Dashboard Tab
    // --------------------------------------------------

    test('TC02 - Verify Deal Dashboard tab', async ({ page }) => {

        const dealDashboard = page.getByText(
            'Deal Dashboard',
            { exact: true }
        );

        await expect(dealDashboard).toBeVisible();

        await dealDashboard.click();

        await expect(dealDashboard).toBeVisible();
    });


    // --------------------------------------------------
    // TC03 - Verify CP Dashboard Tab
    // --------------------------------------------------

    test('TC03 - Verify CP Dashboard tab', async ({ page }) => {

        const cpDashboard = page.getByText(
            'CP Dashboard',
            { exact: true }
        );

        await expect(cpDashboard).toBeVisible();

        await cpDashboard.click();

        await expect(cpDashboard).toBeVisible();
    });


    // --------------------------------------------------
    // TC04 - Verify Assignee Dropdown
    // --------------------------------------------------

    test('TC04 - Verify Assignee dropdown', async ({ page }) => {

        const assigneeDropdown = page.getByPlaceholder('All Assignee', { exact: true });

        // await expect(assigneeDropdown).toBeVisible();

        await assigneeDropdown.click();

        // Verify dropdown is opened
        await expect(
            page.locator('[role="option"]').first()
        ).toBeVisible();
    });


    // --------------------------------------------------
    // TC05 - Verify Product Dropdown
    // --------------------------------------------------

    test.only('TC05 - Verify Product dropdown', async ({ page }) => {

        const productDropdown = page.getByPlaceholder('All Products', { exact: true });

        await expect(productDropdown).toBeVisible();

        await productDropdown.click();

        await expect(
            page.locator('[role="option"]').first()
        ).toBeVisible();
    });


    // --------------------------------------------------
    // TC06 - Verify Status Type Toggle
    // --------------------------------------------------

    test('TC06 - Verify Status Type toggle', async ({ page }) => {

        const statusType = page.getByText(
            'Status type',
            { exact: true }
        );

        await expect(statusType).toBeVisible();

        // Find nearby switch
        const switchElement = page.locator('._knob');

        if (await switchElement.count()) {
            await switchElement.click();
        }
    });


    // --------------------------------------------------
    // TC07 - Verify Date Type Toggle
    // --------------------------------------------------

    test('TC07 - Verify Date Type toggle', async ({ page }) => {

        const dateType = page.getByText(
            'Date type',
            { exact: true }
        );

        await expect(dateType).toBeVisible();

        const switchElement = page.locator('._knob').first();

        if (await switchElement.count()) {
            await switchElement.click();
        }
    });


    // --------------------------------------------------
    // TC08 - Verify Date Range
    // --------------------------------------------------

    /* test.only('TC08 - Verify Date range is displayed', async ({ page }) => {
 
         const dateRange = page.getby(
             /Jul 16, 2026 - Aug 13, 2026/
         );
 
         await expect(dateRange).toBeVisible();
     }); */


    // --------------------------------------------------
    // TC09 - Verify Weekly Toggle
    // --------------------------------------------------

    test('TC09 - Verify Weekly view', async ({ page }) => {

        const weeklyButton = page.getByRole('heading', { name: 'W', exact: true });

        await expect(weeklyButton).toBeVisible();

        await weeklyButton.click();

        await expect(
            page.getByRole('heading', { name: 'W', exact: true })
        ).toBeVisible();

        await expect(
            page.getByText('WEEKLY', { exact: true })
        ).toBeVisible();
    });


    // --------------------------------------------------
    // TC10 - Verify Monthly Toggle
    // --------------------------------------------------

    test('TC10 - Verify Monthly view', async ({ page }) => {

        const monthlyButton = page.getByRole('heading', { name: 'M', exact: true });

        await expect(monthlyButton).toBeVisible();

        await monthlyButton.click();

        await page.waitForTimeout(1000);

        await expect(
            page.getByRole('heading', { name: 'M', exact: true })).toBeVisible();


    });


    // --------------------------------------------------
    // TC11 - Verify Weekly Data
    // --------------------------------------------------

    /*test.only('TC11 - Verify weekly deal data', async ({ page }) => {

        await expect(
            page.getByText('WEEKLY', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText(
                'August 10, 2026 - August 11, 2026',
                { exact: true }
            )
        ).toBeVisible();

        await expect(
            page.getByText(
                'August 3, 2026 - August 9, 2026',
                { exact: true }
            )
        ).toBeVisible();
    });  */


    // --------------------------------------------------
    // TC12 - Verify Dashboard Columns
    // --------------------------------------------------

    test('TC12 - Verify dashboard columns', async ({ page }) => {

        await expect(
            page.getByText('TOTAL DEALS', { exact: true })
        ).toBeVisible();

        /*await expect(
            page.getByText('BOOKING', { exact: true })
        ).toBeVisible(); */

        await expect(
            page.getByText(' Contactable', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText(' Fresh', { exact: true })
        ).toBeVisible();
    });


    // --------------------------------------------------
    // TC13 - Verify Total Deals Count
    // --------------------------------------------------

    /*test('TC13 - Verify Total Deals count', async ({ page }) => {

        const weeklyRow = page.getByText(
            'August 10, 2026 - August 11, 2026',
            { exact: true }
        );

        await expect(weeklyRow).toBeVisible();

        // Find the row containing this date
        const row = weeklyRow.locator('xpath=ancestor::*[self::tr]');

        if (await row.count()) {

            await expect(row).toContainText('7');
        }
    }); */


    // --------------------------------------------------
    // TC14 - Expand Weekly Row
    // --------------------------------------------------

    /*test('TC14 - Verify weekly row expand/collapse', async ({ page }) => {

        const weeklyRow = page.getByText(
            'August 10, 2026 - August 11, 2026',
            { exact: true }
        );

        await expect(weeklyRow).toBeVisible();

        // Find clickable parent
        const parent = weeklyRow.locator('xpath=..');

        await parent.click();

        await page.waitForTimeout(500);
    }); */


    // --------------------------------------------------
    // TC15 - Verify Dashboard Navigation
    // --------------------------------------------------

    test('TC15 - Verify Dashboard navigation', async ({ page }) => {

        const dashboardMenu = page.getByText(
            'Dashboard',
            { exact: true }
        ).first();

        await expect(dashboardMenu).toBeVisible();

        await dashboardMenu.click();

        await expect(page).toHaveURL(
            /dashboard/
        );
    });


    // --------------------------------------------------
    // TC16 - Verify Deals Navigation
    // --------------------------------------------------

    test('TC16 - Verify Deals navigation', async ({ page }) => {

        const dealsMenu = page.getByText(
            'Deals',
            { exact: true }
        );

        await expect(dealsMenu).toBeVisible();

        await dealsMenu.click();

        await expect(page).toHaveURL(
            /deal/i
        );
    });


    // --------------------------------------------------
    // TC17 - Verify Dashboard Refresh
    // --------------------------------------------------

    test('TC17 - Verify dashboard after page refresh', async ({ page }) => {

        await page.reload();

        await expect(
            page.getByText('Dashboard', { exact: true }).first()
        ).toBeVisible();

        await expect(
            page.getByText('Deal Dashboard', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText('TOTAL DEALS', { exact: true })
        ).toBeVisible();
    });


    // --------------------------------------------------
    // TC18 - Verify Dashboard Horizontal Scroll
    // --------------------------------------------------

    test.only('TC18 - Verify dashboard data columns', async ({ page }) => {

        await expect(
            page.getByText('TOTAL DEALS', { exact: true })
        ).toBeVisible();


        await expect(
            page.getByText(' Contactable', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText(' Fresh', { exact: true })
        ).toBeVisible();
    });

}); 