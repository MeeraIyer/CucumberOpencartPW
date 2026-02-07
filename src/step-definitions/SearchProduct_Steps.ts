import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { CucumberWorld } from "../world/CucumberWorld";

When('the user enter {string} in the search bar', async function(productName: string) {

    await this.homePage.enterProductName(productName);

});

When('the user clicks on the search button', async function() {

    await this.homePage.clickSearchButton();
    
});

Then('the user should be able to see the {string} based on the {string} search', async function(expectedResult: string, productName: string) {
    
    expect(await this.searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
    const isProductFound = await this.searchResultsPage.isProductExists(productName);

    if(expectedResult === 'success')
    {
        expect(isProductFound).toBeTruthy();
        console.log(`Product ${productName} found in search results.`);

    }else if(expectedResult === 'failure')
    {
       expect(isProductFound).toBeFalsy();
       console.log(`Product ${productName} not found in search results as expected.`);
    }

});

Then('the {string} should be displayed in the Search results page', async function(productName: string) {

    const isProductFound = await this.searchResultsPage.isProductExists(productName);
    expect(isProductFound).toBeTruthy();

});

When('the user clicks on the Product Comparison link for the success message', async function(){

    this.productComparePage = await this.searchResultsPage.clickProductComparisonLink();
    expect(await this.productComparePage.IsProductCmpHdrExists()).toBe('Product Comparison');

});

Then('the user should be taken to the product comparison page with the details of the {string}', async function(productName: string){

    // Validate header again
    const header = await this.productComparePage.IsProductCmpHdrExists();
    expect(header).toBe('Product Comparison');

    // Validate product exists in comparison table
    const isProductPresent = await this.productComparePage.isProductListed(productName);
    expect(isProductPresent).toBeTruthy();


});