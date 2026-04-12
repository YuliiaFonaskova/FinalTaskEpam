const InventoryPage = require("../../pages/inventorypage");
const LoginPage = require("../../pages/loginpage");
const Logger = require("../../utils/logger");

describe("Inventory test", () => {
  beforeEach(async () => {
    // GIVEN user is logged in and on inventory page
    await LoginPage.loginAsStandardUser();
  });

  it("Should open inventory page after login", async () => {
    // GIVEN user is logged in
    const url = await browser.getUrl();

    // THEN inventory page should be opened
    expect(url).toContain("inventory");
  });

  it("Checking inventory list", async () => {
    Logger.log("[TEST] Checking inventory list");

    // WHEN inventory items are loaded

    // THEN user should see 6 products
    await expect(InventoryPage.inventoryList).toBeElementsArrayOfSize(6);
  });

  it("Each product should have name, price and description", async () => {
    // THEN each product should have name, price and description
    const productName = "Sauce Labs Backpack";

    await expect(InventoryPage.getItemName(productName)).toBeDisplayed();
    await expect(InventoryPage.getItemPrice(productName)).toBeDisplayed();
    await expect(InventoryPage.getItemDesc(productName)).toBeDisplayed();
  });
});

describe("Should display footer social links", () => {
  beforeEach(async () => {
    // GIVEN user is logged in and on inventory page
    await LoginPage.loginAsStandardUser();
  });

  it("Should display footer social links", async () => {
    Logger.log("[TEST] Checking footer links");
    // WHEN user scrolls to footer
    await InventoryPage.footer.scrollIntoView();
    // THEN social links should be displayed
    await expect(InventoryPage.twitter).toBeDisplayed();
    await expect(InventoryPage.facebook).toBeDisplayed();
    await expect(InventoryPage.linkedin).toBeDisplayed();

    const twitterHref = await InventoryPage.twitter.getAttribute("href");
    const facebookHref = await InventoryPage.facebook.getAttribute("href");
    const linkedinHref = await InventoryPage.linkedin.getAttribute("href");

    await expect(twitterHref).toContain("twitter.com");
    await expect(facebookHref).toContain("facebook.com");
    await expect(linkedinHref).toContain("linkedin.com");
  });
});
