const { test, expect } = require("@playwright/test");

test("CP Onboarding -> Admin Approval -> CP Access Application", async ({
    browser
}) => {

    // ============================================================
    // CREATE SEPARATE BROWSER CONTEXTS
    // ============================================================

    // CP user session
    const cpContext = await browser.newContext({
        viewport: {
            width: 400,
            height: 550
        }
    });

    // LeadZump Admin session
    const adminContext = await browser.newContext({
        viewport: {
            width: 980,
            height: 1300
        }
    });

    const cpPage = await cpContext.newPage();
    const adminPage = await adminContext.newPage();


    // ============================================================
    // TEST DATA
    // ============================================================

    const cpPhone = "8877665678";


    const otp = "111111";

    const adminEmail = "Leadzump123+N@gmail.com";

    const adminPassword = "Naga@442";

    const cpName = "Test User";

    const cpPhoneDisplay = "+918877665678";



    // ============================================================
    // PART 1
    // CP SIGN IN
    // ============================================================

    await test.step("CP Sign In", async () => {

        await cpPage.goto(
            "https://dev.leadzump.ai/leadzump/NAGEN2/page/bpSignIn",
            {
                waitUntil: "domcontentloaded"
            }
        );

        console.log(
            "CP Sign In Page:",
            cpPage.url()
        );


        // Enter CP mobile number
        await cpPage
            .locator(
                '[name="t_43mJstxiXV4DD5b7sonPpS"]'
            )
            .fill(cpPhone);


        // Reject existing popup/message if displayed
        await cpPage.getByText("Reject").click();


        // Continue
        await cpPage
            .locator(
                '[class="comp compButton button _text _primary  "]'
            )
            .first()
            .click({
                force: true
            });


        // Get OTP
        await cpPage
            .getByTitle("Get OTP")
            .click();


        console.log(
            "OTP requested successfully"
        );
    });


    // ============================================================
    // PART 2
    // ENTER OTP
    // ============================================================

    await test.step("Enter CP OTP", async () => {

        const otpInputs = cpPage.locator(
            'input[name="otp"]'
        );

        await expect(
            otpInputs.first()
        ).toBeVisible({
            timeout: 10000
        });


        // Enter OTP one digit at a time
        for (let i = 0; i < otp.length; i++) {

            await otpInputs
                .nth(i)
                .fill(otp[i]);
        }


        console.log(
            "OTP entered successfully"
        );
    });


    // ============================================================
    // PART 2.5
    // EMPLOYEE / CP ADDRESS DETAILS
    // ============================================================

    /* await test.step(
        "Enter Employee Address Details",
        async () => {

            // Address
            await cpPage
                .locator(
                    '[name="1vXJI2Xag6j4q4z7A4cC17"]'
                )
                .fill("1/411/1");


            // City / Town
            await cpPage
                .locator(
                    '[name="t_7dLxUAfSqv4Wj1Wozwvy5"]'
                )
                .fill("utukur");


            // State
            await cpPage
                .locator(
                    '[name="t_4Rr28gWw0V1cEE0MxSuPTe"]'
                )
                .fill("AP");


            // Pincode
            await cpPage
                .locator(
                    '[name="t_5f4eLogrpYgRsmiev3AZka"]'
                )
                .fill("516126");


            // Country
            await cpPage
                .locator(
                    '[name="t_241ojXTlWVSWdpkHynrW3l"]'
                )
                .fill("India");


            console.log(
                "Employee address details entered successfully"
            );
        }
    );


    // ============================================================
    // PART 2.6
    // ACCEPT TERMS AND CONDITIONS
    // ============================================================

    await test.step(
        "Accept Terms and Conditions",
        async () => {

            // Find Terms checkbox
            const termsCheckbox =
                cpPage.getByRole("checkbox");


            // Verify checkbox is visible
            await expect(
                termsCheckbox
            ).toBeVisible({
                timeout: 10000
            });


            // Select checkbox
            await termsCheckbox.click();


            console.log(
                "Terms and Conditions checkbox selected"
            );


            // Click Request Acess  button
            await cpPage
                .getByRole("button", {
                    name: /Request Access/i
                })
                .click();


            console.log(
                "Request Acess button clicked"
            );
        }
    );


    // ============================================================
    // PART 3
    // VERIFY ONBOARDING COMPLETED
    // ============================================================



    // ============================================================
    // PART 4
    // CLICK GO TO DASHBOARD
    // ============================================================

    await test.step(
        "Click Go To Dashboard",
        async () => {

            const goToDashboard =
                cpPage.getByRole(
                    "button",
                    {
                        name: /Go to dashboard/i
                    }
                );


            


            console.log(
                "Before Go To Dashboard:",
                cpPage.url()
            );


            // Click
            await goToDashboard.click();


            // Wait for application processing
            await cpPage.waitForTimeout(3000);


            console.log(
                "After Go To Dashboard:",
                cpPage.url()
            );
        }
    );

    */
    // ============================================================
    // PART 5
    // OPEN LEADZUMP CHANNEL PARTNER PAGE
    // ============================================================

    await test.step(
        "Open LeadZump Channel Partner Page",
        async () => {

            /*
             * Admin uses separate browser context.
             */

            await adminPage.goto(
                "https://dev.leadzump.ai/businessPartners",
                {
                    waitUntil: "domcontentloaded"
                }
            );


            console.log(
                "Admin page:",
                adminPage.url()
            );


            await expect(
                adminPage
            ).toHaveTitle("Leadzump");
        }
    );


    // ============================================================
    // PART 6
    // ADMIN SIGN IN
    // ============================================================

    await test.step(
        "Admin Sign In",
        async () => {

            //  await adminPage.getByTitle("SIGN IN").first().click();

            await adminPage.getByText("Reject").click();
            // Email
            await adminPage
                .getByPlaceholder(
                    "Enter your email"
                ).first()
                .fill(adminEmail);


            // Password
            await adminPage
                .getByPlaceholder(
                    "Enter password"
                ).first()
                .fill(adminPassword);


            // Sign in
            await adminPage
                .getByRole('button', { name: ' Sign in ', exact: true })
                .click();

            await adminPage.getByTitle("NAGEN2").first().click();

            await adminPage.waitForTimeout(3000);


            console.log(
                "Admin login completed:",
                adminPage.url()
            );
        }
    );


    // ============================================================
    // PART 7
    // SELECT CP
    // ============================================================

    await test.step(
        "Select Channel Partner",
        async () => {

            // Select CP
            /* await adminPage
                 .getByTitle(cpName)
                 .click();
 
 
             console.log(
                 "CP selected:",
                 cpName
             );   */


            // Select CP phone
            await adminPage
                .getByText(cpPhoneDisplay)
                .click();


            console.log(
                "CP phone selected:",
                cpPhoneDisplay
            );
        }
    );


    // ============================================================
    // PART 8
    // OPEN BASIC INFORMATION
    // ============================================================

    /* await test.step(
         "Open Basic Information",
         async () => {
 
             await adminPage
                 .getByText("Basic Information")
                 .click();
 
 
             console.log(
                 "Basic Information opened"
             );
         }
     );   */


    // ============================================================
    // PART 9
    // ACCEPT BUSINESS PARTNER
    // ============================================================

    await test.step(
        "Accept Business Partner",
        async () => {

            // Accept
            const acceptButton =
                adminPage.getByTitle("Accept");


            await expect(
                acceptButton
            ).toBeVisible({
                timeout: 10000
            });


            await acceptButton.click();


            console.log(
                "Accept button clicked"
            );


            // Accept Business Partner
            const acceptBusinessPartner =
                adminPage.getByTitle(
                    "Accept business partner"
                );


            await expect(
                acceptBusinessPartner
            ).toBeVisible({
                timeout: 10000
            });


            await acceptBusinessPartner.click();


            console.log(
                "Accept business partner clicked"
            );


            // Verify acceptance
            await expect(
                adminPage.getByTitle("Add bio")
            ).toBeVisible({
                timeout: 15000
            });


            console.log(
                "CP accepted successfully"
            );
        }
    );


    // ============================================================
    // PART 10
    // RETURN TO CP SIDE
    // ============================================================

    await test.step(
        "Return To CP Side",
        async () => {

            /*
             * We continue using cpPage.
             *
             * The CP session is still available because
             * CP has its own browser context.
             */

            await cpPage.goto(
                "https://dev.leadzump.ai/bpOnBoarding",
                {
                    waitUntil: "domcontentloaded"
                }
            );


            await cpPage.waitForTimeout(2000);


            console.log(
                "CP onboarding page:",
                cpPage.url()
            );
        }
    );


    // ============================================================
    // PART 11
    // ACCESS APPLICATION
    // ============================================================

    await test.step(
        "Access CP Application",
        async () => {

            const accessApplication =
                cpPage.getByTitle(
                    "Access Application"
                );


            await expect(
                accessApplication
            ).toBeVisible({
                timeout: 15000
            });


            console.log(
                "Access Application button visible"
            );


            await accessApplication.click();


            await cpPage.waitForTimeout(3000);


            console.log(
                "After Access Application:",
                cpPage.url()
            );
        }
    );


    // ============================================================
    // PART 12
    // VERIFY CP APPLICATION
    // ============================================================

    await test.step(
        "Verify CP Application Access",
        async () => {

            await expect(
                cpPage
                    .getByTitle("Add deal")
                    .last()
            ).toBeVisible({
                timeout: 15000
            });


            console.log(
                "CP application accessed successfully"
            );
        }
    );


    // ============================================================
    // PART 13
    // ADD DEAL
    // ============================================================

    await test.step(
        "Create Deal",
        async () => {

            // Click Add Deal
            await cpPage
                .getByTitle("Add deal")
                .last()
                .click();


            // Open deal form
            await cpPage
                .locator(
                    '[class="comp compGrid _noAnchorGrid _SINGLECOLUMNLAYOUT  _HEAVY _ROUND _LIGHTHIGH _NONE "]'
                )
                .last()
                .click();


            // Deal name
            await cpPage
                .getByRole("textbox")
                .nth(1)
                .fill("Sasi");


            // Phone
            await cpPage
                .getByRole("textbox")
                .nth(2)
                .fill("9867766669");


            // Email
            await cpPage
                .getByRole("textbox")
                .nth(3)
                .fill(
                    "lead128+Sasi7@gmail.com"
                );


            // Create Deal
            await cpPage
                .getByText("Add deal")
                .last()
                .click();


            await cpPage.waitForTimeout(2000);


            console.log(
                "Deal created successfully"
            );
        }
    );


    // ============================================================
    // PART 14
    // ADD TEAMMATE
    // ============================================================

    await test.step(
        "Add Teammate",
        async () => {

            // Open menu
            await cpPage
                .getByTitle("Button")
                .nth(4)
                .click();


            // Teammates
            await cpPage
                .getByRole("link", {
                    name: "imageIcon Teammates"
                })
                .click();


            // Add Teammate
            await cpPage
                .getByRole("button", {
                    name: "+ Teammate"
                })
                .click();


            // First Name
            await cpPage
                .getByRole("textbox")
                .nth(1)
                .fill("Tulasi");


            // Last Name
            await cpPage
                .getByRole("textbox")
                .nth(2)
                .fill("G");


            // Email
            await cpPage
                .getByRole("textbox")
                .nth(3)
                .fill(
                    "Teammate12443+Tulasi@gmail.com"
                );


            // Phone
            await cpPage
                .getByRole("textbox")
                .nth(4)
                .fill(
                    "87665 876898"
                );


            // Invite
            await cpPage
                .getByTitle("Invite")
                .last()
                .click();


            await cpPage.waitForTimeout(2000);


            console.log(
                "Teammate invited successfully"
            );
        }
    );


    // ============================================================
    // PART 15
    // VERIFY ASSETS
    // ============================================================

    await test.step(
        "Verify Assets",
        async () => {

            // Open menu
            await cpPage
                .getByTitle("Button")
                .nth(4)
                .click();


            // Assets
            await cpPage
                .getByRole("link", {
                    name: "ImageIcon Assets"
                })
                .click();


            // Namma Mane
            await cpPage
                .getByRole("button", {
                    name: "Image Namma Mane"
                })
                .click();


            // Workspace
            await cpPage
                .getByRole("button", {
                    name: "Image workSpace"
                })
                .click();


            // Verify Sample.png
            await expect(
                cpPage.getByRole("button", {
                    name: "Sample.png Sample.png left"
                })
            ).toBeVisible({
                timeout: 10000
            });


            console.log(
                "Assets verified successfully"
            );


            // Go back from Workspace
            await cpPage
                .getByRole("button", {
                    name: " workSpace "
                })
                .click();


            // Go back from Namma Mane
            await cpPage
                .getByRole("button", {
                    name: " Namma Mane "
                })
                .click();
        }
    );


    // ============================================================
    // PART 16
    // SETTINGS
    // ============================================================

    await test.step(
        "Open Settings",
        async () => {

            // Open menu
            await cpPage
                .getByTitle("Button")
                .nth(3)
                .click();


            // Settings
            await cpPage
                .getByRole("link", {
                    name: "imageIcon Settings"
                })
                .click();


            console.log(
                "Settings opened successfully"
            );
        }
    );


    // ============================================================
    // PART 17
    // LOGOUT
    // ============================================================

    await test.step(
        "Logout CP",
        async () => {

            // Open menu
            await cpPage
                .getByTitle("Button")
                .nth(3)
                .click();


            // Logout
            await cpPage
                .getByRole("link", {
                    name: " Logout"
                })
                .click();


            await cpPage.waitForTimeout(2000);


            console.log(
                "CP logged out successfully"
            );
        }
    );


    // ============================================================
    // CLOSE BROWSER CONTEXTS
    // ============================================================

    await cpContext.close();

    await adminContext.close();

});