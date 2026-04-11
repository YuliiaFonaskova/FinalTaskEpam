const InventoryPage = require("../../pages/inventorypage");
const ProductPage = require("../../pages/productpage");
const LoginPage = require("../../pages/loginpage");
const CartPage = require("../../pages/cartpage");

describe("Product Details (UC-1)", () => {
  const productName = "Sauce Labs Backpack";
  // GIVEN user is logged in
  beforeEach(async () => {
    await LoginPage.loginAsStandardUser();
  });

  it("Should verify product details", async () => {
    console.log("[TEST] Opening product page");
    const product = {
      name: await InventoryPage.getItemName(productName).getText(),
      price: await InventoryPage.getItemPrice(productName).getText(),
      desc: await InventoryPage.getItemDesc(productName).getText(),
    };

    console.log(`[TEST] Checking product: ${product.name}`);
    // WHEN user opens product
    await InventoryPage.openItem(productName);

    const details = {
      name: await ProductPage.itemName.getText(),
      price: await ProductPage.itemPrice.getText(),
      desc: await ProductPage.itemDesc.getText(),
    };
    // THEN product details should match inventory
    expect(product).toEqual(details);
  });

  it("Should add product to cart", async () => {
    console.log("[TEST] Adding product to cart");

    // GIVEN user is on product page

    await InventoryPage.openItem(productName);
    // WHEN user adds product to cart
    await ProductPage.addToCart();
    // THEN product should appear in cart
    await CartPage.openCart();

    await expect(CartPage.getItemName(productName)).toHaveText(productName);
  });
});
