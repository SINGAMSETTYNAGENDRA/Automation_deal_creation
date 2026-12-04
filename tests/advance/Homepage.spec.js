import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://stage.leadzump.ai/deals');
    await page.locator('.mi').click();
    await page.getByRole('button', { name: ' Start for Free ' }).first().click();
    await page.locator('.mi').click();
    /* await page.getByRole('button', { name: ' Lets Connect ' }).click();
     await page.getByRole('button', { name: 'todayDate' }).click();
     await page.getByText('7', { exact: true }).click();
     await page.getByText(':00 - 15:30').click();
 
     await page.getByRole('textbox', { name: 'First name*' }).fill('naveen');
 
     await page.getByRole('textbox', { name: 'Last name *' }).fill('bhanu');
 
     await page.getByRole('textbox', { name: 'Email address*' }).fill('leadzump123+NaveenB@gmail.com');
 
     await page.getByRole('textbox', { name: 'Company website*' }).fill('Na');
 
     await page.getByRole('textbox', { name: 'Objective*' }).fill('Na');
     await page.getByRole('textbox', { name: 'How you heard about us ?*' }).click();
     await page.getByRole('option', { name: 'Twitter' }).click();
     await page.getByRole('button', { name: 'Confirm' }).click();
  
     await page.getByRole('button', { name: 'Go to home' }).click();
 */
    await page.locator('#H7d1N6r99796edBZd8t9L > div > img').first().click();
    await page.locator('div').filter({ hasText: 'Custom Sales Pipelines Fully' }).nth(5).click();
    await page.getByRole('button', { name: 'left' }).nth(1).click();


    await page.getByRole('button', { name: 'left', exact: true }).nth(3).click();

    await page.getByRole('button', { name: 'left', exact: true }).nth(5).click();
    await page.getByText('CompanyAbout us').first().click();
    await page.getByRole('link', { name: 'About us' }).click();
    await page.getByRole('link', { name: 'SiteZump' }).click();
    await page.goto('https://stage.leadzump.ai/');
    await page.getByRole('link', { name: 'CXZump' }).click();
    await page.goto('https://stage.leadzump.ai/');
    await page.getByRole('link', { name: 'AdZump' }).click();
    await page.goto('https://stage.leadzump.ai/');
    await page.getByRole('button', { name: 'SIGN IN' }).click();

    await page.getByRole('textbox', { name: 'Work email ID*' }).fill('leadzump123+Test@gmail.com');

    await page.getByRole('textbox', { name: 'Password*' }).fill('Naga@123');
    await page.locator('._passwordIcon').click();
    await page.getByRole('button', { name: ' Sign in ' }).click();
    await page.getByRole('link', { name: 'imageIcon Dashboard' }).click();
    await page.getByText('CP Dashboard').click();
    await page.getByText('Deal Dashboard').click();
    await page.getByRole('link', { name: 'imageIcon Deals' }).click();
    await page.getByRole('link', { name: 'imageIcon Accounts' }).click();
    await page.getByRole('link', { name: 'imageIcon Products' }).click();
    await page.getByRole('link', { name: 'imageIcon My Tasks' }).click();
    await page.getByRole('link', { name: 'imageIcon Reports' }).click();
    await page.getByRole('link', { name: 'imageIcon Channel Partner' }).click();
    await page.getByRole('link', { name: 'imageIcon Organisation' }).click();
    await page.getByRole('link', { name: 'imageIcon Settings' }).click();
    await page.getByRole('link', { name: 'imageIcon Deals' }).click();

    await page.getByRole('heading', { name: 'LeadZump', exact: true }).click();
    await page.locator('div').filter({ hasText: /^L$/ }).first().click();
});