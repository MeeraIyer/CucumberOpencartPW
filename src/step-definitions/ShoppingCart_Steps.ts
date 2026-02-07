import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import {HomePage} from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductDisplayPage } from '../pages/ProductDisplayPage';
import { WishListPage } from '../pages/WishListPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';
import { CucumberWorld } from "../world/CucumberWorld";

 When('the user clicks on the Shopping Cart button', async function()
 {
    await this.shoppingCartPage.clickOnShoppingCartbtn();

 });

 When('the user clicks on the Add to Cart button for {string} to see the success message', async function(productName)
 {
    await this.searchResultsPage.isProductExists(productName);
    await this.searchResultsPage.addToCartFromSearchResults(productName);
   const successMessage = await this.searchResultsPage.waitForAddToCartSuccess();
      expect(successMessage, "Success message was not found").not.toBeNull();
    expect(successMessage).toContain(productName);

   // expect(await this.productDisplayPage.isAddToCartSuccess()).toContain(`Success: You have added ${productName} to your shopping cart!`);

 });

 When('the user clicks on the Continue Shopping button', async function()
 {
      await this.shoppingCartPage.clickContinuebtn();
 });