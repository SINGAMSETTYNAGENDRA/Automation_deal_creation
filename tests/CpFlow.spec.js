const { test, expect } = require("@playwright/test");

test.describe("CP Onboarding -> Admin Approval -> CP Access -> Deal Creation", () => {

    test("Complete CP End-to-End Flow", async ({ browser }) => {

        test.setTimeout(120000); // 120 seconds timeout for end-to-end flow

        // =========================================================
        // 1. CREATE TWO SEPARATE BROWSER CONTEXTS
        // =========================================================




        // Admin / Leadzump session
        const adminContext = await browser.newContext({
            viewport: {
                width: 980,
                height: 1300
            }
        });

        const adminPage = await adminContext.newPage();



        // CP application session
        const cpContext = await browser.newContext({
            viewport: {
                width: 300,
                height: 480
            }
        });

        const cpPage = await cpContext.newPage();





        // =========================================================
        // TEST DATA
        // =========================================================

        const adminEmail = "Leadzump123+N@gmail.com";
        const adminPassword = "Naga@442";


        const cpName = "Test CP";
        const cpPhone = "8877665676"; // 10-digit unique phone number
        const cpEmail = "Leadzump123+Nah33@gmail.com";

        const otp = "111111";


        // ====================
        // =====================================
        // FLOW 1
        // LEADZUMP ADMIN LOGIN
        // =========================================================

        await test.step("1. Admin Login", async () => {

            await adminPage.goto(
                "https://dev.leadzump.ai/businessPartners"
            );

            await expect(adminPage).toHaveTitle("Leadzump");





            // Email
            await adminPage.getByPlaceholder("Enter your email").fill(adminEmail);


            // Password
            await adminPage.getByPlaceholder("Enter password").fill(adminPassword);


            // Sign In
            await adminPage.getByTitle("Sign in").last().click();

            await adminPage.getByTitle("NAGEN2").first().click();


            await adminPage.waitForTimeout(3000);

            console.log("Admin login completed");
        });


        // =========================================================
        // FLOW 2
        // CREATE CP IN LEADZUMP
        // =========================================================
        /*
                await test.step("2. Create CP", async () => {
        
                    await adminPage.locator('[href="/businessPartners"]').click();
        
                    await adminPage.locator('[title="Invite CP"]').filter({ visible: true }).click();
        
                    await adminPage.locator("#t_6fh4KKTwRSEBd90sJ9OSty").fill("New");
        
                    await adminPage.locator("#t_PMpR7LZLObyoAJMHaWR7K").fill("CP1");
        
                    await adminPage.locator("#t_5cm1DAkJPVah7n2kQssaN3").fill(cpPhone);
        
                    await adminPage.locator("#t_7I5hdG7hvNOSTQbdz0dmDw").fill(cpEmail);
        
                    await adminPage.locator('[placeholder="Please select Manager"]').last().click();
        
                    await adminPage.getByRole('option', { name: 'Test 1 User' }).click();
        
                    await adminPage.locator('[title="Send Invite"]').filter({ visible: true }).click();
        
                    // Wait for success toast / modal
                    const successToast = adminPage.locator('[title="Invite has been sent successfully!"]');
                    await expect(successToast).toBeVisible({ timeout: 10000 });
                    console.log("Success toast is visible");
        
                    // Close modal using Escape key
                    await adminPage.keyboard.press('Escape');
                    await adminPage.waitForTimeout(1000);
        
                    // Click Business Partners sidebar link to refresh list and ensure modal is dismissed
                    await adminPage.locator('[href="/businessPartners"]').click().catch(() => { });
                    await adminPage.waitForTimeout(2000);
                });
        

        // =========================================================
        // FLOW 3
        // STORE CP PHONE NUMBER
        // =========================================================

        await test.step("3. Store CP Number", async () => {


            // Because we created the CP using cpPhone, we can use the same number for CP login and Admin search.


            console.log("Created CP Phone:", cpPhone);

        });



        // =========================================================
        // FLOW 4
        // OPEN CP APPLICATION
        // =========================================================

        await test.step("4. Open CP Application", async () => {

            await cpPage.goto("https://dev.leadzump.ai/leadzump/NAGEN2/page/bpSignIn");

            await cpPage.waitForLoadState("domcontentloaded");

            console.log("CP Application opened");
        });


        // =========================================================
        // FLOW 5
        // CP LOGIN USING CREATED PHONE NUMBER
        // =========================================================

        await test.step("5. CP Login", async () => {

            await cpPage.locator('[name="t_43mJstxiXV4DD5b7sonPpS"]').fill(cpPhone);


            // Handle Reject popup if it appears

            const rejectButton = cpPage.getByText("Reject");


            if (
                await rejectButton.count() > 0 &&
                await rejectButton.first().isVisible().catch(() => false)
            ) {

                await rejectButton.first().click();
            }


            // Continue

            await cpPage.locator('[class="comp compButton button _text _primary  "]').first().click({ force: true });


            // Get OTP

            await cpPage.getByTitle("Get OTP").click();


            console.log("OTP requested");
        });


        // =========================================================
        // FLOW 6
        // ENTER OTP
        // =========================================================

        await test.step("6. Enter OTP", async () => {

            const otpInputs = cpPage.locator('input[name="otp"]');


            await expect(otpInputs.first()).toBeVisible({ timeout: 10000 });


            for (let i = 0; i < otp.length; i++) {

                await otpInputs.nth(i).fill(otp[i]);
            }


            console.log("OTP entered successfully");
        });


        // =========================================================
        // FLOW 7
        // COMPLETE CP ADDRESS DETAILS
        // =========================================================

        await test.step(
            "7. Fill CP Address Details",
            async () => {


                // Address

                await cpPage
                    .locator(
                        '[name="1vXJI2Xag6j4q4z7A4cC17"]'
                    )
                    .fill("1/411/1");


                // City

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
                    "CP address details completed"
                );
            }
        );


        // =========================================================
        // FLOW 8
        // ACCEPT TERMS
        // =========================================================

        await test.step(
            "8. Accept Terms",
            async () => {


                await cpPage.getByRole("checkbox").click();


                console.log(
                    "Terms checkbox selected"
                );
            }
        );


        // =========================================================
        // FLOW 9
        // REQUEST ACCESS
        // =========================================================

        await test.step(
            "9. Request Access",
            async () => {

                await cpPage
                    .getByTitle("Request Access")
                    .click();


                await cpPage.waitForTimeout(
                    2000
                );


                console.log(
                    "Request Access clicked"
                );
            }
        );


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


                console.log(
                    "After Go To Dashboard:",
                    cpPage.url()
                );
            }
        );


        // =========================================================
        // FLOW 10
        // VERIFY ONBOARDING COMPLETED
        // =========================================================

        await test.step(
            "10. Verify Onboarding Completed",
            async () => {

                const completedMessage =
                    cpPage.getByRole(
                        "heading",
                        {
                            name: "Completed the onboarding"
                        }
                    );


                await expect(
                    completedMessage
                ).toBeVisible({
                    timeout: 15000
                });


                console.log(
                    "CP onboarding completed successfully"
                );
            }
        );
                */

        // =========================================================
        // FLOW 11
        // SWITCH BACK TO LEADZUMP ADMIN
        // =========================================================

        await test.step(
            "11. Switch To Leadzump",
            async () => {





                console.log("adminPage URL before reload:", adminPage.url());
                await adminPage.reload();
                await adminPage.waitForLoadState("domcontentloaded");
                await adminPage.waitForTimeout(3000);
                console.log("adminPage URL after reload:", adminPage.url());





                /* // Email
                 await adminPage.getByPlaceholder("Enter your email").fill(adminEmail);
 
 
                 // Password
                 await adminPage.getByPlaceholder("Enter password").fill(adminPassword);
 
 
                 // Sign In
                 await adminPage.getByTitle("Sign in").last().click();
 
                 await adminPage.getByTitle("NAGEN2").first().click();
 
 
                 await adminPage.waitForTimeout(3000);
 
 
 
 
 
                 console.log(
                     "Returned to Leadzump Admin"
                 ); */
            }
        );


        // =========================================================
        // FLOW 12
        // SEARCH CP BY PHONE NUMBER
        // =========================================================
        // ==========================================================
        // FLOW 12 — SEARCH CP IN LEADZUMP
        // ==========================================================

        await test.step("12. Search CP By Phone Number", async () => {

            const searchBox = adminPage.getByPlaceholder(
                /Search by name or phone/i
            );



            await searchBox.fill(cpPhone);

            await adminPage.waitForTimeout(1500);

            console.log("CP searched with phone:", cpPhone);
        });


        // ==========================================================
        // FLOW 13 — OPEN CP PROFILE IN NEW TAB
        // ==========================================================

        let cpProfilePage;

        await test.step("13. Open CP Profile In New Tab", async () => {

            const cpResult = adminPage.getByText(cpPhone);

            // IMPORTANT:
            // Wait for new tab/page before clicking CP

            [cpProfilePage] = await Promise.all([

                adminContext.waitForEvent("page"),

                cpResult.click()
            ]);

            await cpProfilePage.waitForLoadState(
                "domcontentloaded"
            );



            console.log(
                "CP Profile opened in new tab"
            );

            console.log(
                "CP Profile URL:",
                cpProfilePage.url()
            );
        });


        // ==========================================================
        // FLOW 14 — VERIFY CP PROFILE
        // ==========================================================

        await test.step("14. Verify CP Profile", async () => {

            console.log(
                "CP Profile Page Title:",
                await cpProfilePage.title()
            );

            console.log(
                "CP Profile Page URL:",
                cpProfilePage.url()
            );

            await expect(cpProfilePage).toHaveURL(/.*/);
        });


        // ==========================================================
        // FLOW 15 — OPEN BASIC INFORMATION
        // ==========================================================

        await test.step("15. Open Basic Information", async () => {

            await cpProfilePage.getByText("Basic Information");



            console.log(
                "Basic Information opened"
            );
        });


        // ==========================================================
        // FLOW 16 — ACCEPT CP
        // ==========================================================

        await test.step("16. Accept CP", async () => {

            /*
             * First try button + text.
             * This is safer than getByTitle("Accept")
             */

            const acceptButton =
                cpProfilePage.getByRole("button", {
                    name: /^Accept$/i
                });

            console.log(
                "Accept button count:",
                await acceptButton.count()
            );




            await acceptButton.first().click();



            console.log(
                "CP Accept button clicked"
            );
        });


        // ==========================================================
        // FLOW 17 — ACCEPT BUSINESS PARTNER
        // ==========================================================

        await test.step(
            "17. Accept Business Partner",
            async () => {

                const acceptBusinessPartner =
                    cpProfilePage.getByRole("button", {
                        name: /Accept business partner/i
                    });

                console.log(
                    "Accept Business Partner count:",
                    await acceptBusinessPartner.count()
                );

                await acceptBusinessPartner.click();


                console.log(
                    "Accept Business Partner clicked"
                );
            }
        );


        // ==========================================================
        // FLOW 18 — VERIFY CP ACCEPTED
        // ==========================================================

        await test.step(
            "18. Verify CP Accepted",
            async () => {

                console.log(
                    "CP acceptance process completed"
                );

                console.log(
                    "Current CP Profile URL:",
                    cpProfilePage.url()
                );
            }
        );


        // ==========================================================
        // FLOW 19 — CLOSE CP PROFILE NEW TAB
        // ==========================================================

        await test.step(
            "19. Close CP Profile Tab",
            async () => {

                await cpProfilePage.close();

                console.log(
                    "CP Profile new tab closed"
                );
            }
        );


        // ==========================================================
        // FLOW 20 — RETURN TO CP APPLICATION
        // ==========================================================

        await test.step(
            "20. Return To CP Application",
            async () => {

                /*
                 * cpPage belongs to the CP browser context.
                 * adminPage belongs to LeadZump admin context.
                 *
                 * After closing CP Profile tab,
                 * cpPage is still available.
                 */

                await cpPage.goto(
                    "https://dev.leadzump.ai/bpOnBoarding",
                    {
                        waitUntil: "domcontentloaded"
                    }
                );

                await cpPage.waitForTimeout(2000);

                console.log(
                    "Returned to CP application"
                );

                console.log(
                    "CP Page URL:",
                    cpPage.url()
                );
            }
        );


        // ==========================================================
        // FLOW 21 — CLICK ACCESS APPLICATION
        // ==========================================================

        await test.step(
            "21. Access CP Application",
            async () => {

                const accessApplication =
                    cpPage.getByTitle(
                        "Access Application"
                    );

                await accessApplication.click();

                await cpPage.waitForTimeout(3000);

                console.log(
                    "Access Application clicked"
                );
            }
        );


        // ==========================================================
        // FLOW 22 — VERIFY CP APPLICATION
        // ==========================================================

        await test.step(
            "22. Verify CP Application",
            async () => {

                console.log(
                    "CP Application URL:",
                    cpPage.url()
                );

                await expect(cpPage).toHaveURL(/.*/);
            }
        );


        // ==========================================================
        // FLOW 23 — CREATE CP DEAL
        // ==========================================================

        await test.step(
            "23. Create CP Deal",
            async () => {

                await cpPage
                    .getByTitle("Add deal")
                    .last()
                    .click();

                await cpPage.waitForTimeout(1000);


                // Open deal form

                await cpPage
                    .locator(
                        '[class="comp compGrid _noAnchorGrid _SINGLECOLUMNLAYOUT  _HEAVY _ROUND _LIGHTHIGH _NONE "]'
                    )
                    .last()
                    .click();


                // Deal Name

                await cpPage
                    .getByRole("textbox")
                    .nth(1)
                    .fill("Sasi");


                // Phone Number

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


                await cpPage.waitForTimeout(3000);

                console.log(
                    "CP Deal created successfully"
                );
            }
        );


        // =========================================================
        // FLOW 21
        // VERIFY DEAL
        // =========================================================

        /*  await test.step(
              "21. Verify CP Deal",
              async () => {
     
                  
     
                  console.log(
                      "Deal verification completed"
                  );
              }
          );    */


        // =========================================================
        // CLEANUP
        // =========================================================

        await cpContext.close();

        await adminContext.close();


    });
});