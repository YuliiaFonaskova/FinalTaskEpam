class InventoryPage {
  get inventoryList() {
    return $$(".inventory_item");
  }

  get footer() {
    return $(".footer");
  }

  get twitter() {
    return $(".social_twitter a");
  }

  get facebook() {
    return $(".social_facebook a");
  }

  get linkedin() {
    return $(".social_linkedin a");
  }

  getItemContainer(name) {
    return $(`//div[@class="inventory_item"][.//div[text()="${name}"]]`);
  }

  getItemName(name) {
    return this.getItemContainer(name).$(".inventory_item_name");
  }

  getItemPrice(name) {
    return this.getItemContainer(name).$(".inventory_item_price");
  }

  getItemDesc(name) {
    return this.getItemContainer(name).$(".inventory_item_desc");
  }

  getAddToCartButton(name) {
    return this.getItemContainer(name).$("button");
  }

  async openItem(name) {
    const item = await this.getItemName(name);
    await item.waitForDisplayed();
    await item.scrollIntoView();
    await item.click();
  }

  async addToCart(name) {
    const button = await this.getAddToCartButton(name);
    await button.waitForClickable();
    await button.click();
  }
}

module.exports = new InventoryPage();
