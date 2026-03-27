const InventoryPage = require("../../pages/inventorypage");
const LoginPage = require("../../pages/loginpage")

describe ('Inventory test', () => {

    beforeEach (async () => {
        // GIVEN user is logged in and on inventory page
        await LoginPage.openUrl();
        await LoginPage.login('standard_user', 'secret_sauce');
    }); 

    it ('Checking url', async () => {
        // GIVEN user is logged in and on inventory page
        const url = await browser.getUrl();

        // THEN inventory page should be opened
        expect(url).toContain('inventory'); 
    });

   it('Checking inventory list', async () => {

        // GIVEN user is on inventory page

        // WHEN inventory items are loaded

        // THEN user should see 6 products
        await expect(InventoryPage.inventoryList)
        .toBeElementsArrayOfSize(6);
    });

})

describe ('Checking footer', () => {

    beforeEach(async () => {
        // GIVEN user is logged in and on inventory page
        await LoginPage.openUrl();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('Check footer social links', async () => {
        
        // WHEN user scrolls to footer
    await InventoryPage.footer.waitForDisplayed();
    await InventoryPage.footer.scrollIntoView();
    
        // THEN social links should be visible
    await expect(InventoryPage.twitter).toBeDisplayed();
    await expect(InventoryPage.facebook).toBeDisplayed();
    await expect(InventoryPage.linkedin).toBeDisplayed();

        // AND links should have correct URLs
    const twitterHref = await InventoryPage.twitter.getAttribute('href');
    const facebookHref = await InventoryPage.facebook.getAttribute('href');
    const linkedinHref = await InventoryPage.linkedin.getAttribute('href');

    expect(twitterHref).toContain('twitter.com');
    expect(facebookHref).toContain('facebook.com');
    expect(linkedinHref).toContain('linkedin.com');
});
});
