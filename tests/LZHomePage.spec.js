import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://dev.leadzump.ai/');
    await page.getByRole('button', { name: 'SIGN IN' }).click();
    await page.getByText('Welcome backSign in to access').click();
    await page.locator('.mi').click();
    await page.getByRole('button', { name: 'SIGN UP' }).click();
    await page.locator('.mi').click();
    await page.getByRole('img', { name: 'Image' }).first().click();
    await page.goto('https://dev.leadzump.ai/deals');
    await page.locator('.mi').click();
    await page.getByRole('heading', { name: 'CRM that works for you,' }).click();
    await page.getByRole('button', { name: ' Start for Free ' }).first().click();
    await page.getByText('Create your accountBuilt for').click();
    await page.locator('.mi').click();
    await page.getByRole('button', { name: ' Lets Connect ' }).click();
    await page.getByRole('button', { name: 'todayDate' }).click();
    await page.getByText(':30 - 17:00').click();

    await page.getByRole('textbox', { name: 'First name*' }).fill('naga');


    await page.getByRole('textbox', { name: 'Last name *' }).fill('Singam');

    await page.getByRole('textbox', { name: 'Email address*' }).fill('leadzump123+naga@gmail.com');

    await page.getByRole('textbox', { name: 'Company website*' }).fill('Na');

    await page.getByRole('textbox', { name: 'Objective*' }).fill('Na');
    await page.getByRole('textbox', { name: 'How you heard about us ?*' }).click();
    await page.getByText('Instagram').click();
    await page.getByRole('button', { name: 'Confirm' }).click();

    await page.getByRole('heading', { name: 'This meeting is scheduled' }).click();


    await page.getByRole('button', { name: 'Go to home' }).click();


    await page.getByRole('heading', { name: 'Privacy, Security,Compliance' }).click();
    await page.getByRole('button', { name: ' Start for Free ' }).nth(1).click();
    await page.locator('.mi').click();
    await page.getByRole('button', { name: ' Book a Demo ' }).click();
    await page.locator('div').nth(5).click();
    await page.getByRole('button', { name: 'left What is LeadZump?' }).click();
    await page.getByRole('button', { name: 'left' }).nth(1).click();

    await page.getByRole('button', { name: 'left' }).nth(5).click();
    await page.getByRole('button', { name: 'left', exact: true }).nth(5).click();

    await page.getByRole('link', { name: 'About us' }).click();
    await page.goto('https://dev.leadzump.ai/');
    await page.getByRole('link', { name: 'SiteZump' }).click();
    await page.goto('https://dev.leadzump.ai/');
    await page.getByRole('link', { name: 'CXZump' }).click();
    await page.goto('https://dev.leadzump.ai/');
    await page.getByRole('link', { name: 'AdZump' }).click();
    await page.goto('https://dev.leadzump.ai/');
});