import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import { CucumberWorld } from "../world/CucumberWorld";

When('the user hover over the Compare Product icon of {string} to see the tooltip text', async function (productName: string) {

    const tooltiptext = await this.searchResultsPage.HoverCompareProduct(productName);
    console.log(`Tooltip text displayed: ${tooltiptext}`);
    expect(tooltiptext).toContain('Compare this Product');

});

Then('the user clicks on the compare product icon for the {string} to see the success message', async function (productName: string) {

    const successMsg = await this.searchResultsPage.ClickCompareProduct(productName);
    console.log(`Success message displayed: ${successMsg}`);
    expect(successMsg).toContain(`Success: You have added ${productName} to your product comparison!`);

});

