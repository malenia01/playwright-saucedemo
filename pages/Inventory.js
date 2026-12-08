class Inventory{

    constructor(page){
        this.inventoryItems = page.locator('[data-test="inventory-item"]');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.sortDropDown = page.locator('[data-test="product-sort-container"]');
        this.itemPrices = page.locator('[data-test="inventory-item-price"]');

    }

    async getProductCard(productname){
        return await this.inventoryItems.filter({hasText : productname});
    }

    async addProductCard(productName){
        const product = await this.getProductCard(productName);
        await product.getByRole('button', {name : "Add to cart"}).click();
    }

    async getCartCount(){
        const hasBadge = await this.cartBadge.count();
        if(hasBadge === 0) return 0;
        return parseInt(await this.cartBadge.textContent() , 10);
    }

    async sortBy(optionValue){
        await this.sortDropDown.selectOption(optionValue);
    }

    async getAllProductPrices(){
        const priceTexts = await this.itemPrices.allTextContents();
        return priceTexts.map((p)=>{ parseFloat(p.replace('$',''));});
    }

}

module.exports = {Inventory};