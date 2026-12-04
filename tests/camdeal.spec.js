import { test, expect, request } from '@playwright/test';

test('Create 100 deals', async ({ request }) => {

    const requests = [];

    for (let i = 1; i <= 100; i++) {

        const payload = {
            clientCode: "FIN",
            appCode: "leadzump",
            leadDetails: {
                email: `test${i}@gmail.com`,
                fullName: `Test User ${i}`,
                phone: `+91987654${String(i).padStart(4, '0')}`,
                platform: "facebook",
                subSource: "Facebook",
                source: "Social media",
                customFields: {
                    "Please enter your 'Whatsapp Number' to share the Floor Plan":
                        `99999${String(i).padStart(5, '0')}`
                }
            },
            campaignDetails: {
                utmKeyword: `keyword_${i}`,
                campaignId: `campaign_${i}`,
                campaignName: `Campaign ${i}`,
                campaignType: "Search and product",
                campaignPlatform: "FACEBOOK",
                adSetId: `adset_${i}`,
                adSetName: `Adset ${i}`,
                adId: `ad_${i}`,
                adName: `Ad ${i}`
            },
            comment: "Automation Test"
        };

        requests.push(
            request.post('https://dev.leadzump.ai/api/open/tickets/req/campaigns', {
                data: payload
            })
        );
    }

    const responses = await Promise.all(requests);

    responses.forEach(response => {
        expect(response.ok()).toBeTruthy();
    });

});