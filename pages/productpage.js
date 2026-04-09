class ProductPage {
  get itemName() {
    return $(".inventory_details_name");
  }

  get itemDesc() {
    return $(".inventory_details_desc");
  }

  get itemPrice() {
    return $(".inventory_details_price");
  }

  get addToCartButton() {
    return $('[data-test^="add-to-cart"]');
  }

  get removeButton() {
    return $('[data-test^="remove"]');
  }

  async addToCart() {
    await this.addToCartButton.waitForClickable();
    await this.addToCartButton.click();
  }
}

module.exports = new ProductPage();
