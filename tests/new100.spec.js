const { test, expect } = require('@playwright/test');
const XLSX = require('xlsx');

// Read Excel
const workbook = XLSX.readFile('./100_dummy_deals.xlsx');
const sheetName = workbook.SheetNames[0];
const deals = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

test('Create 100 deals through API', async ({ request }) => {
    test.setTimeout(120000);

    let dealIndex = 0;
    const baseTimestamp = Math.floor(Date.now() / 1000);

    for (const deal of deals) {
        dealIndex++;
        const uniqueEmail = `automation.deal${dealIndex}+${baseTimestamp}@gmail.com`;
        const uniquePhone = `9876${String(baseTimestamp).slice(-4)}${String(dealIndex % 100).padStart(2, '0')}`;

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

                platform: "facebook",
                subSource: "Facebook",
                source: "Social media",

                customFields: {
                    "Please enter your 'Whatsapp Number' to share the Floor Plan":
                        deal.phone
                }
            },

            campaignDetails: {
                utmKeyword: "test keyword",
                campaignId: "120239405980170306",
                campaignName: "Primus | ABO | 03 Feb 26",
                campaignType: "Search and product",
                campaignPlatform: "FACEBOOK",
                adSetId: "new_city1_001",
                adSetName: "Cirty Adset",
                adId: "ad_city_001",
                adName: "New Ad"
            },

            comment: "new deal"
        };

        const response = await request.post(
            'https://dev.leadzump.ai/api/open/tickets/req/campaigns',
            {
                headers: {
                    'Content-Type': 'application/json',
                    // Authorization: `Bearer ${token}`
                },
                data: payload
            }
        );

        if (!response.ok()) {
            console.error('API Error Response:', response.status(), await response.text());
        }
        expect(response.ok()).toBeTruthy();

        const responseBody = await response.json();

        console.log(
            `Created Deal => ${deal.dealName}`,
            response.status(),
            responseBody
        );
    }
});