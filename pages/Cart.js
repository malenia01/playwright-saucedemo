class Cart{

    constructor(page){
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.cartItem = page.locator('[data-test="inventory-item"]');
        this.checkoutButton = page.getByRole('button',{name: "Checkout"});
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueOverviewButton = page.getByRole('button',{name : "Continue"});
        this.subtotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.totalPrice = page.locator('[data-test="total-label"]');
        this.finishButton = page.getByRole('button',{name: 'Finish'});
        this.getCompleteHeader = page.locator('[data-test="complete-header"]');
    }

    async goToCart(){
        await this.cartLink.click();
    }

    async getAllCartNames(){
        return await this.itemNames.allTextContents();
    }

    async removeProduct(productName){
        const item = await this.getCartItem(productName);
        await item.getByRole('button',{name : "Remove"}).click();
    }

    getCartItem(productName){
        return this.cartItem.filter({hasText : productName});
    }

    async getCartItemCount(){
        return this.cartItem.count();
    }

    async clickOnCheckOut(){
        await this.checkoutButton.click();
    }

    async fillInformation(firstName,lastName,postalCode){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async continueToOverview(){
        await this.continueOverviewButton.click();
    }

    async getSubtotal(){
        const text = await this.subtotal.allTextContents();
        return parseFloat(text[0].replace('Item total: $',''));
    }

    async getTax(){
        const text = await this.tax.allTextContents();
        return parseFloat(text[0].replace('Tax: $',''));
    }

    async getTotal(){
        const text = await this.totalPrice.allTextContents();
        return parseFloat(text[0].replace('Total: $',''));
    }

    async clickFinishButton(){
        await this.finishButton.click();
    }


}

module.exports = {Cart};