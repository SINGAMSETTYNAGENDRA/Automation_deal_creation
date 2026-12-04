const { test, expect } = require('@playwright/test');
const XLSX = require('xlsx');

// Read Excel File
const workbook = XLSX.readFile('./100_dummy_deals.xlsx');
const sheetName = workbook.SheetNames[0];
const deals = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

// Campaign Selection Function
function getCampaign(index) {

    // Deals 1 - 25
    if (index >= 1 && index <= 25) {
        return {
            platform: "facebook",
            subSource: "Facebook",
            campaignId: "120239405980170306",
            campaignName: "Click and Win",
            campaignType: "Search and product",
            campaignPlatform: "FACEBOOK"
        };
    }

    // Deals 26 - 50
    if (index >= 26 && index <= 50) {
        return {
            platform: "google",
            subSource: "GOOGLE",
            campaignId: "21367850110",
            campaignName: "Greeenesto Primus - Brand Campaign - 07June 24",
            campaignType: "SEARCH",
            campaignPlatform: "GOOGLE"
        };
    }

    // Deals 51 - 75
    if (index >= 51 && index <= 75) {
        return {
            platform: "google",
            subSource: "GOOGLE",
            campaignId: "23552235831",
            campaignName: "White Waters Generic Search Campaign - 12 Feb 26",
            campaignType: "SEARCH",
            campaignPlatform: "GOOGLE"
        };
    }

    // Deals 76 - 100
    return {
        platform: "facebook",
        subSource: "Facebook",
        campaignId: "120227293552290220",
        campaignName: "Purva - Forms - AI - 9/5/25",
        campaignType: "Search and product",
        campaignPlatform: "FACEBOOK"
    };
}

test('Create 100 Deals Across Multiple Campaigns', async ({ request }) => {

    test.setTimeout(180000);

    let dealIndex = 0;
    let successCount = 0;
    let failureCount = 0;

    const baseTimestamp = Math.floor(Date.now() / 1000);

    for (const deal of deals) {

        dealIndex++;

        const campaign = getCampaign(dealIndex);

        // Generate unique email
        const uniqueEmail =
            `automation.deal${dealIndex}+${baseTimestamp}@gmail.com`;

        // Generate unique phone
        const uniquePhone =
            `9876${String(baseTimestamp).slice(-4)}${String(dealIndex).padStart(2, '0')}`;

        const payload = {
            clientCode: "FIN",
            appCode: "leadzump",

            leadDetails: {
                email: uniqueEmail,
                fullName: deal.dealName,
                phone: uniquePhone,

                companyName: null,
                workEmail: null,
                workPhoneNumber: null,
                jobTitle: null,
                militaryStatus: null,
                relationshipStatus: null,
                maritalStatus: null,
                gender: null,
                dob: null,
                lastName: null,
                firstName: null,
                zipCode: null,
                postCode: null,
                country: null,
                province: null,
                streetAddress: null,
                state: null,
                city: null,
                whatsappNumber: null,

                platform: campaign.platform,
                subSource: campaign.subSource,
                source: "Social media",

                customFields: {
                    "Please enter your 'Whatsapp Number' to share the Floor Plan":
                        uniquePhone
                }
            },

            campaignDetails: {
                utmKeyword: "test keyword",

                campaignId: campaign.campaignId,
                campaignName: campaign.campaignName,
                campaignType: campaign.campaignType,
                campaignPlatform: campaign.campaignPlatform,

                adSetId: "new_city1_001",
                adSetName: "Cirty Adset",
                adId: "ad_city_001",
                adName: "New Ad"
            },

            comment: "new deal"
        };

        try {

            const response = await request.post(
                'https://dev.leadzump.ai/leadzumptwo/FIN/api/open/tickets/req/campaigns',
                {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    data: payload
                }
            );

            if (!response.ok()) {

                failureCount++;

                console.error(
                    `❌ Deal ${dealIndex} Failed`,
                    response.status(),
                    await response.text()
                );

                continue;
            }

            const responseBody = await response.json();

            successCount++;

            console.log(
                `✅ Deal ${dealIndex} Created | Campaign: ${campaign.campaignName} | Status: ${response.status()}`
            );

            console.log(responseBody);

        } catch (error) {

            failureCount++;

            console.error(
                `❌ Deal ${dealIndex} Exception`,
                error.message
            );
        }
    }

    console.log('\n====================================');
    console.log(`Total Deals    : ${deals.length}`);
    console.log(`Success Count  : ${successCount}`);
    console.log(`Failure Count  : ${failureCount}`);
    console.log('====================================\n');

    expect(failureCount).toBe(0);
});
