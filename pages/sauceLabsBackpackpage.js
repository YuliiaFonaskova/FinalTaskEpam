class SauceLabsBackpack {

    get itemName () {
        return $('[data-test="inventory-item-name"]');
    }

    get itemDesc () {
        return $('[data-test="inventory-item-desc"]');
    }

    get itemPrice () {
        return $('[data-test="inventory-item-price"]');
    }

    get itemButton () {
        return $('[data-test="add-to-cart"]');
    }

    get itemButtonRemove () {
        return $('[data-test="remove"]');
    }


}


module.exports = new SauceLabsBackpack();