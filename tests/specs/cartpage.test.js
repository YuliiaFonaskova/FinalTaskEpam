const InventoryPage = require("../../pages/inventorypage");
const CartPage = require("../../pages/cartpage");
const LoginPage = require("../../pages/loginpage");

describe("Cart Page", () => {
  const productName = "Sauce Labs Backpack";

  beforeEach(async () => {
    // GIVEN user is logged in and on inventory page
    await LoginPage.loginAsStandardUser();
  });

  it("Should add product to cart and display it in cart", async () => {
    console.log(`Adding product to cart: ${productName}`);

    await InventoryPage.addToCart(productName);

    await CartPage.openCart();

    const url = await browser.getUrl();
    expect(url).toContain("cart");

    await expect(CartPage.getItemName(productName)).toHaveText(productName);
  });
});
