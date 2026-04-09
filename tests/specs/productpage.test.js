const InventoryPage = require("../../pages/inventorypage");
const ProductPage = require("../../pages/productpage");
const LoginPage = require("../../pages/loginpage");
const CartPage = require("../../pages/cartpage");

describe("Product Details (UC-1)", () => {
  const productName = "Sauce Labs Backpack";

  beforeEach(async () => {
    await LoginPage.loginAsStandardUser();
  });

  it("Should verify product details and add to cart", async () => {
    const name = await InventoryPage.getItemName(productName).getText();
    const price = await InventoryPage.getItemPrice(productName).getText();
    const desc = await InventoryPage.getItemDesc(productName).getText();

    console.log(`Checking product: ${name}`);

    await InventoryPage.openItem(productName);
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes("inventory-item"),
      { timeout: 5000 },
    );

    await ProductPage.itemName.waitForDisplayed();

    await expect(ProductPage.itemName).toHaveText(name);
    await expect(ProductPage.itemPrice).toHaveText(price);
    await expect(ProductPage.itemDesc).toHaveText(desc);

    await ProductPage.addToCart();

    await CartPage.openCart();
    await expect(CartPage.getItemName(productName)).toHaveText(productName);
  });
});
