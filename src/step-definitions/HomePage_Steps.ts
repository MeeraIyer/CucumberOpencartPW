import { Given, When, Then } from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import logger from "../logger/logger";
import { HomePage } from "../pages/HomePage";
import { CucumberWorld } from "../world/CucumberWorld";

const url = "https://tutorialsninja.com/demo/index.php?route=common/home";


Given('I navigate to the Opencart homepage', async function (this: CucumberWorld) {
    try {
        await this.homePage.navigateToHomePage(url);
        logger.info(`Navigated to URL: ${url}`);
        this.setUrl(url);
    } catch (error: any) {
        logger.error('An error has occurred: ' + error.message);
    }
});

When('I click on the My Account link and select Login', async function (this: CucumberWorld) {
    //await page.pause();
    logger.info(`Base URL stored in Cucumber World: ${this.getURL()}`);

    await this.homePage.clickMyAccountLink();
    await this.homePage.clickloginLink();
});

When('I click on the My Account link and select Register option', async function (this: CucumberWorld) {

    await this.homePage.clickMyAccountLink();

    await this.homePage.clickRegisterLink();

});

When('the user clicks on the Store Logo to go to the homepage', async function (this: CucumberWorld) {

    await this.homePage.isStoreLogoexists();
    await this.homePage.clickStoreLogo();
});

When('the user scrolls down to the Featured Products section', async function (this: CucumberWorld) {

    await this.homePage.scrollToBottom();
    await this.homePage.isFeaturedSectionExists();

});

Then('the user should be navigated to the Home Page successfully', async function (this: CucumberWorld) {

    await this.homePage.isHomePageExists();

});

/* //Retrieve all current open pages (tabs)
 const allPages = await pageFixture.context.pages();

 //Assign the most recent tab to pageFixture.page
 pageFixture.page = allPages[allPages.length - 1];

 //Bring the newly assigned tab to the front (Make it active)
 await pageFixture.page.bringToFront();

 //Ensure the newly assigned tab is also fully maximised 
 await pageFixture.page.setViewportSize({ width: 1920, height: 1080 });*/
