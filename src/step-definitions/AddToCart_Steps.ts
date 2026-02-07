import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";
import { ProductPage } from "../pages/ProductPage"
import { CucumberWorld } from "../world/CucumberWorld";

When('the user clicks on the {string} to navigate to the Product Display Page', async function (productName: string) {

     expect(await this.searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
     const isProductFound = await this.searchResultsPage.isProductExists(productName);
     if(isProductFound)
     {
     await this.searchResultsPage.selectProducts(productName);
     }
    await this.productPage.productHeader.waitFor({ state: 'visible', timeout: 7000 });
    expect(await this.productPage.isProductHeaderExists(productName)).toBeTruthy();

});

When('the user enters {string} and clicks on the Add to Cart button to see the success message', async function (quantity: string) {

    await this.productPage.addProductToCart(quantity);

});


When('the user clicks on the Shopping Cart link from the success message', async function () {

    await this.productPage.clickViewCartLink();

});

Then('the user should be taken to the Shopping Cart page with the details of the {string}', async function (productName: string) {

     expect(await this.shoppingCartPage.verifyShoppingCart()).toContain('Shopping Cart');
       expect(await this.shoppingCartPage.isProductInCart(productName)).toBeTruthy();

});