class CartPage {
  get cartButton() {
    return $('[data-test="shopping-cart-link"]');
  }

  get cartItems() {
    return $$(".cart_item");
  }

  getItemByName(name) {
    return $(`//div[@class="cart_item"][.//div[contains(text(),"${name}")]]`);
  }

  getItemName(name) {
    return this.getItemByName(name).$(".inventory_item_name");
  }

  async openCart() {
    await this.cartButton.waitForClickable();
    await this.cartButton.click();
  }
}

module.exports = new CartPage();
