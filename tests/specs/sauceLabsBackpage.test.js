const InventoryPage = require("../../pages/inventorypage");
const LoginPage = require("../../pages/loginpage");
const SauceLabsBackpack = require('../../pages/sauceLabsBackpackpage')

describe ('SauceLabsBackpackpage checking', () => {

    beforeEach (async () => {
        // GIVEN user is logged in and on inventory page
        await LoginPage.openUrl();
        await LoginPage.login('standard_user', 'secret_sauce');
        
        });

        const productName = "Sauce Labs Backpack";

    it ('Open Sauce Labs Backpack details page', async () => {
        // WHEN user opens product details page
        await InventoryPage.openItem(productName);
        
        // THEN correct product page should be opened
        const urlItemId4 = await browser.getUrl();
        expect(urlItemId4).toContain('inventory-item.html?id=4');
        });

    it ('Validation information', async () => {

        // GIVEN user is on inventory page
        const itemName = await InventoryPage.itemSauceLabsBackpackName.getText();
        console.log(`Verifying product: ${itemName}`);
        const itemPrice = await InventoryPage.itemSauceLabsBackpackPrice.getText();
        const itemDesc = await InventoryPage.itemSauceLabsBackpackDesc.getText();

        // WHEN user opens product details page
        await InventoryPage.openItem(productName);

        // WHEN user clicks add to cart button
        await expect(SauceLabsBackpack.itemName).toHaveText(itemName);
        await expect(SauceLabsBackpack.itemPrice).toHaveText(itemPrice);
        await expect(SauceLabsBackpack.itemDesc).toHaveText(itemDesc);

    });

    it ('Adding an item to the cart', async () => {
        // GIVEN user is on product details page
        await InventoryPage.openItem(productName);

        // GIVEN user is on product details page
        await (SauceLabsBackpack.itemButton).waitForClickable();
        await (SauceLabsBackpack.itemButton).click();

        // THEN remove button should be displayed
        await expect (SauceLabsBackpack.itemButtonRemove).toBeDisplayed();
    });

   it('Removing an item from the cart by button', async () => {

        // GIVEN user is on product details page
        await InventoryPage.openItem(productName);

        // GIVEN user is on product details page
        if (await SauceLabsBackpack.itemButton.isDisplayed()) {
        await SauceLabsBackpack.itemButton.click();
        }

        await expect(SauceLabsBackpack.itemButtonRemove).toBeDisplayed();

        // WHEN user clicks remove button
        await SauceLabsBackpack.itemButtonRemove.waitForClickable();
        await SauceLabsBackpack.itemButtonRemove.click();

        // THEN add to cart button should be visible again
        await expect(SauceLabsBackpack.itemButton).toBeDisplayed();
    });

});