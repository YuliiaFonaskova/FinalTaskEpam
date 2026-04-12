const InventoryPage = require("../../pages/inventorypage");
const CartPage = require("../../pages/cartpage");
const LoginPage = require("../../pages/loginpage");
const Logger = require("../../utils/logger");

describe("Cart Page", () => {
  const productName = "Sauce Labs Backpack";

  beforeEach(async () => {
    // GIVEN user is logged in and on inventory page
    await LoginPage.loginAsStandardUser();
  });

  it("Should add product to cart and display it in cart", async () => {
    // WHEN user adds product to cart
    Logger.log(`[TEST] Adding product to cart: ${productName}`);

    await InventoryPage.addToCart(productName);

    await CartPage.openCart();

    const url = await browser.getUrl();
    expect(url).toContain("cart");
    // THEN product should be visible in cart
    await expect(CartPage.getItemName(productName)).toHaveText(productName);
  });
});
