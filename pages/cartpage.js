class CartPage {
  get cartButton() {
    return $('[data-test="shopping-cart-link"]');
  }

  get cartItemName() {
    return $(".inventory_item_name");
  }
}

module.exports = new CartPage();
