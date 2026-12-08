// @ts-check
const {test,expect} = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const {Inventory} = require('../pages/Inventory');
const {Cart} = require('../pages/Cart');
const users = require('../data/users');
const constants = require('../data/constants');

/** @type {LoginPage} */
let loginPage;

/** @type {Inventory} */
let inventory;

/** @type {Cart} */
let cart;


test.beforeEach(async ({page}) =>{
    loginPage = new LoginPage(page);
    inventory = new Inventory(page);
    cart = new Cart(page);

    await loginPage.open();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
});

test('added products appear correctly in cart', async ({page}) =>{
    await inventory.addProductCard(constants.text.sauceLabsBackPackText);
    await inventory.addProductCard(constants.text.sauceLabsBikeLightText);
    await cart.goToCart();
    await expect(page).toHaveURL(constants.urls.cart);
    const itemNames = await cart.getAllCartNames();
    expect(itemNames).toEqual([constants.text.sauceLabsBackPackText,constants.text.sauceLabsBikeLightText]);
});

test('product can be removed from the cart', async ({page}) => {
    await inventory.addProductCard(constants.text.sauceLabsBackPackText);
    await inventory.addProductCard(constants.text.sauceLabsBikeLightText);
    await cart.goToCart();

    await cart.removeProduct(constants.text.sauceLabsBackPackText);
    const count = await cart.getCartItemCount();
    expect(count).toBe(1);

    const remainingNames = await cart.getAllCartNames();
    expect(remainingNames[0]).toEqual(constants.text.sauceLabsBikeLightText);

})

test.only('Add a product to cart and head to checkout and user can proceed with right info' , async({page}) =>{
    await inventory.addProductCard(constants.text.sauceLabsBackPackText);
    await inventory.addProductCard(constants.text.sauceLabsBikeLightText);
    await cart.goToCart();
    await cart.clickOnCheckOut();

    await expect(page).toHaveURL(constants.urls.checkout1url);
    await cart.fillInformation(constants.checkOutData.firstName, constants.checkOutData.lastName, constants.checkOutData.postalCode);
    await cart.continueToOverview();
    await expect(page).toHaveURL(constants.urls.checkout2url);

    const subtotal = await cart.getSubtotal();
    const tax = await cart.getTax();
    const total = await cart.getTotal();

    expect(total).toBeCloseTo(subtotal+tax, 2);

    await cart.clickFinishButton();
    await expect(page).toHaveURL(constants.urls.thankyouurl);
    await expect(cart.getCompleteHeader).toHaveText('Thank you for your order!');

})