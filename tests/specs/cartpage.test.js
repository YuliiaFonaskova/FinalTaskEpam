// const InventoryPage = require("../../pages/inventorypage");
// const CartPage = require("../../pages/cartpage");
// const LoginPage = require("../../pages/loginpage");

// describe("Checking cart", () => {
//   beforeEach(async () => {
//     // GIVEN user is logged in and on inventory page
//     await LoginPage.openUrl();
//     await LoginPage.login("standard_user", "secret_sauce");
//   });

//   it("Checking cart", async () => {
//     // GIVEN user is on inventory page
//     const url = await browser.getUrl();
//     await expect(url).toContain("inventory");

//     const itemName = await InventoryPage.itemSauceLabsBackpackName.getText();

//     console.log(`Adding product to cart: ${itemName}`);

//     // WHEN user adds product to cart
//     await InventoryPage.itemSauceLabsBackpackBtn.waitForClickable();
//     await InventoryPage.itemSauceLabsBackpackBtn.click();

//     // THEN remove button should be displayed
//     await expect(InventoryPage.itemSauceLabsBackpackBtnRemove).toBeDisplayed();

//     // WHEN user navigates to cart page
//     await CartPage.cartButton.waitForClickable();
//     await CartPage.cartButton.click();

//     // THEN cart page should be opened
//     const urlCart = await browser.getUrl();
//     expect(urlCart).toContain("cart");

//     // AND correct product should be displayed in cart
//     await expect(CartPage.cartItemName).toHaveText(itemName);
//   });
// });
