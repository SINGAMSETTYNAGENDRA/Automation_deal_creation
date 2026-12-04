const { test, expect } = require("@playwright/test");

test.describe("Users Page", () => {

    test.beforeEach(async ({ page }) => {

        await page.goto("https://dev.leadzump.ai/users");


        await page.getByPlaceholder("Enter your email")
            .fill("Leadzump123+N@gmail.com");


        await page.getByPlaceholder("Enter password")
            .fill("Naga@442");


        await page.getByTitle("Sign in").last().click();


        await page.getByTitle("NAGEN2").click();

        await expect(page).toHaveTitle("Leadzump");
    });


    test("Verify Users page", async ({ page }) => {

        await page.locator('[href="/settings"]').click();

        await page.locator('[href="/users"]').click();

        await expect(
            page.getByPlaceholder(
                "Search by name or phone no"
            )
        ).toBeVisible();

        await expect(
            page.getByRole("button", {
                name: /Invite user/i
            })
        ).toBeVisible();

    });


    test("Search user by name", async ({ page }) => {

        const searchBox =
            page.getByPlaceholder(
                "Search by name or phone no"
            );

        await searchBox.fill("Sasi Yadav");

        await expect(
            page.getByText("Sasi Yadav")
        ).toBeVisible();
    });


    test("Search user by phone", async ({ page }) => {

        const searchBox =
            page.getByPlaceholder(
                "Search by name or phone no"
            );

        await searchBox.fill("98877665345");

        // Replace with the expected user
        // assertion based on actual application behavior.
    });


    test("Clear search", async ({ page }) => {

        const searchBox =
            page.getByPlaceholder(
                "Search by name or phone no"
            );

        await searchBox.fill("Sasi Yadav");

        await searchBox.fill("");

        await expect(
            searchBox
        ).toHaveValue("");
    });


    test("Verify Invited tab", async ({ page }) => {

        await page.getByText("Invited").click();

        // Add expected invited-user assertion here
    });


    test("Verify All Users tab", async ({ page }) => {

        await page.getByText("Invited").click();

        await page.getByText("All users").click();

        await page.waitForTimeout(1000);

        await expect(
            page.getByText("All users")
        ).toBeVisible();
    });


    test("Open Invite User", async ({ page }) => {

        await page.getByRole("button", {
            name: /Invite user/i
        }).click();

        await page.getByPlaceholder("Enter first name ").fill("Test");
        await page.getByPlaceholder("Enter last name").fill("User");
        await page.getByPlaceholder("Enter email id").fill("Leadzump123+dpsdj12@gmail.com");
        await page.getByPlaceholder("Enter phone number").fill("7655550595");
        await page.getByPlaceholder("Select a profile").click();
        await page.getByRole('option', { name: 'BP Profile' }).click();

        await page.getByPlaceholder("Select designation").click();
        await page.getByRole('option', { name: 'des33' }).click();
        await page.getByPlaceholder("Select reporting to").click();
        await page.getByRole('option', { name: 'Sales8 User8' }).click();
        await page.getByTitle("Send invitation").click();
        const cc = await page.locator('[title="Invite has been sent successfully!"]').textContent();
        console.log(cc, "Invitation Sent To User");

        // Add assertions for Invite User popup/form
    });

});