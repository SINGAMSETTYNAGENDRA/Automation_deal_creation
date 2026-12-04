const { test, expect } = require("@playwright/test");
test.use({ viewport: { width: 400, height: 550 } })
test("Bp Mobile", async ({ page }) => {
    await page.goto("https://dev.leadzump.ai/leadzump/FIN/page/bpSignIn");
    await page.locator('[name="t_43mJstxiXV4DD5b7sonPpS"]').fill("9887876665");
    await page.getByText("Reject").click();
    await page.locator('[class="comp compButton button _text _primary  "]').first().click({ force: true });

    await page.getByTitle("Get OTP").click();


    const otp = "111111";

    const otpInputs = page.locator('input[name="otp"]');

    for (let i = 0; i < otp.length; i++) {
        await otpInputs.nth(i).fill(otp[i]);
    }

    /* await page.locator('[name="1vXJI2Xag6j4q4z7A4cC17"]').fill("1/411/1");
     await page.locator('[name="t_7dLxUAfSqv4Wj1Wozwvy5"]').fill("utukur");
     await page.locator('[name="t_4Rr28gWw0V1cEE0MxSuPTe"]').fill("AP");
     await page.locator('[name="t_5f4eLogrpYgRsmiev3AZka"]').fill("516126");
     await page.locator('[name="t_241ojXTlWVSWdpkHynrW3l"]').fill("India");
     await page.getByRole('checkbox').click();
     await page.getByTitle("Request Access").click();
 
 
     await page.getByRole('button', { name: ' Go to dashboard ' }).click(); */
    await page.getByRole('heading', { name: 'Completed the onboarding' }).isVisible();

    await page.goto("https://dev.leadzump.ai/businessPartners");
    await expect(page).toHaveTitle("Leadzump");

    await page.getByTitle("SIGN IN").first().click();

    await page.getByPlaceholder("Enter your email")
        .fill("Leadzump123+N@gmail.com");

    await page.getByPlaceholder("Enter password")
        .fill("Naga@442");

    await page.getByTitle("Sign in").last().click();

    await page.getByTitle("NAGEN2").click();

    await page.getByText("+919887876665").click();

    await page.getByText("Basic Information").click();

    await page.getByTitle("Accept").click();

    await page.getByTitle("Accept business partner").click();

    await page.getByTitle("Add bio").isVisible();

    await page.goto("https://dev.leadzump.ai/bpOnBoarding");


    await page.getByTitle("Access Application").click();
    await page.getByTitle("Add deal").last().click();
    await page.locator('[class="comp compGrid _noAnchorGrid _SINGLECOLUMNLAYOUT  _HEAVY _ROUND _LIGHTHIGH _NONE "]').last().click();
    await page.getByRole('textbox').nth(1).fill("Sasi");

    await page.getByRole('textbox').nth(2).fill("9867766669");
    await page.getByRole('textbox').nth(3).fill('lead128+Sasi7@gmail.com');
    await page.getByText("Add deal").last().click();
    await page.waitForTimeout(2000);
    //await page.locator('img[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/shell/bp/More%20Icon.svg"]').click();
    //await page.locator('[style="color: rgb(148, 148, 148); font-size: 16px;"]').click(); 
    await page.getByTitle('Button').nth(4).click();
    await page.getByRole('link', { name: 'imageIcon Teammates' }).click()
    await page.getByRole('button', { name: '+ Teammate' }).click();
    await page.getByRole('textbox').nth(1).fill("Tulasi");
    await page.getByRole('textbox').nth(2).fill("G");
    await page.getByRole('textbox').nth(3).fill("Teammate12443+Tulasi@gmail.com");
    await page.getByRole('textbox').nth(4).fill("87665 876898");
    await page.getByTitle("Invite").last().click();
    //getByRole('button', { name: ' Invite ' }) 
    await page.waitForTimeout(2000);
    await page.getByTitle('Button').nth(4).click();
    //await page.locator('[href="/leadzump/FIN/page/bpAssets"]').click();
    await page.getByRole('link', { name: 'ImageIcon Assets' }).click();
    //await page.locator('[class="comp compGrid _noAnchorGrid _ROWLAYOUT  _NONE _STRAIGHT _NONE _NONE "]').first().click();
    //await page.locator('[class="_leftButtonIcon _icon  fa fa-solid fa-arrow-left"]').click();
    await page.getByRole('button', { name: 'Image Namma Mane' }).click();
    await page.getByRole('button', { name: 'Image workSpace' }).click();
    await page.getByRole('button', { name: 'Sample.png Sample.png left' }).isVisible();
    await page.getByRole('button', { name: ' workSpace ' }).click();
    await page.getByRole('button', { name: ' Namma Mane ' }).click();

    await page.getByTitle('Button').nth(3).click();
    //await page.locator('[href="/leadzump/FIN/page/settingsBp"]').click();
    await page.getByRole('link', { name: 'imageIcon Settings' }).click()
    await page.getByTitle('Button').nth(3).click();
    await page.getByRole('link', { name: ' Logout' }).click();
    await page.waitForTimeout(2000);

    //await page.locator('[href="/leadzump/FIN/page/myProfileBp"]').click();
    /*await page.getByRole('link', { name: 'Image My profile ' }).click()
    await page.getByText('Products').nth(1).click();
    //await page.locator('[class="_leftButtonIcon _icon  fa fa-solid fa-arrow-left"]').first().click();
    getByRole('link', { name: ' Bhanu Cp My profile' }).getByRole('button').click();
    await page.locator('[href="/leadzump/FIN/page/bpSetPassword"]').click();
    await page.locator('[class="_leftButtonIcon _icon  fa fa-solid fa-arrow-left"]').click();
    await page.locator('[href="/leadzump/FIN/page/bpTermsAndConditions"]').click();
    await page.locator('[class="_leftButtonIcon _icon  fa fa-solid fa-arrow-left"]').click();
    await page.locator('img[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/shell/bp/More%20Icon.svg"]').click();
    await page.locator('[href="/leadzump/FIN/page/bpDashboard"]').click();
    await page.locator('img[src="https://cdn-dev.modlix.com/SYSTEM/leadzump/shell/bp/More%20Icon.svg"]').click(); */

});