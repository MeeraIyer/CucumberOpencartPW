import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import {HomePage} from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductDisplayPage } from '../pages/ProductDisplayPage';
import { WishListPage } from '../pages/WishListPage';
import { CucumberWorld } from "../world/CucumberWorld";

When('the user clicks on the Add to WishList button of the {string} to see the success message', async function(productName: string)
{
    await this.searchResultsPage.isProductExists(productName);
    await this.searchResultsPage.AddProductToWishList(productName);

});

When('the user clicks on the WishList link for {string} from the success message', async function(productName: string)
{
    expect(await this.productDisplayPage.isWishListsuccess()).toContain(`Success: You have added ${productName} to your wish list!`);
    await this.productDisplayPage.clickWishListlink();

});

Then('the user should be taken to the WishList page with the details of the {string}', async function(productName: string)
{
    await this.wishListPage.isMyWishListExist();
    await this.wishListPage.verifyProductName(productName);

});