class InventoryPage {

    get inventoryList () {
        return $$('.inventory_item')
    }

    get itemSauceLabsBackpackLink () {
    return $(`//div[text()="Sauce Labs Backpack"]`);
}

    get itemSauceLabsBackpackName () {
        return $(`//div[text()="Sauce Labs Backpack"]`);
    }
    
    get itemSauceLabsBackpackDesc () {
        return $('[data-test="inventory-item-desc"]');
    }

    get itemSauceLabsBackpackPrice () {
        return $('[data-test="inventory-item-price"]');
    }

    get itemSauceLabsBackpackBtn() {
        return $('[data-test="add-to-cart-sauce-labs-backpack"]');
    }

    get itemSauceLabsBackpackBtnRemove() {
        return $('[data-test="remove-sauce-labs-backpack"]')
    }

    get footer() {
        return $('.footer');
    }

    get twitter() {
        return $('.social_twitter a');
    }

    get facebook() {
        return $('.social_facebook a');
    }

    get linkedin() {
        return $('.social_linkedin a');
    }

    getItemByName(name) {
    return $(`//div[text()="${name}"]`);
}


    async openItem(name) {
    const item = await this.getItemByName(name);
    await item.waitForDisplayed();
    await item.scrollIntoView();
    await item.click();
}
}

module.exports = new InventoryPage();