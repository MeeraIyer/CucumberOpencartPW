import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import { RandomDataUtil } from "../utils/randomDataGenerator";
import { StringColorFormat } from '@faker-js/faker';
import { runInThisContext } from "vm";
import { RegistrationPage } from "../pages/RegistrationPage";
import { CucumberWorld } from "../world/CucumberWorld";
import { BasePage } from "../pages/base/BasePage";

const randomPwd = RandomDataUtil.getPassword();

Then('I should be navigated to Register Account Page', async function() {

    await expect(this.registrationPage.registerHeader).toBeVisible();
  
});

When('I type the FirstName', async function() {

    const randomfname = RandomDataUtil.getFirstname();
    await this.registrationPage.setFirstname(randomfname);

});

Then('I type the LastName', async function(){

    const randomlname = RandomDataUtil.getLastname();
    await this.registrationPage.setLastname(randomlname);

});

Then('I type the E-Mail', async function() {

    const randomEmail = RandomDataUtil.getEmail();
    await this.registrationPage.setEmail(randomEmail);

});

Then('I type the Telephone', async function() {

    const randomTelephone = RandomDataUtil.getphoneNumber();
    await this.registrationPage.setTelephone(randomTelephone);

});

Then('I type the Password', async function(){

    await this.registrationPage.setPassword(randomPwd);

});

Then('I type the Confirm Password', async function() {

    await this.registrationPage.setConfirmPassword(randomPwd);

});

Then('I check the Privacy Policy', async function() {

    await this.registrationPage.checkPrivacyPolicy();
});

Then('I click the Continue button', async function() {

    await this.registrationPage.clickContinue();
    //await this.page.waitForLoadState();

});

Then('I should be registered successfully', async function(){

    const registerSuccessMsg = await this.registrationPage.getConfirmationMessage();
    expect(registerSuccessMsg).toBe('Your Account Has Been Created!');

});

When('I leave the {string} blank', async function(field: string) {
    await this.registrationPage.leaveFieldBlank(field);

});

When('I fill all other mandatory fields with valid data other than the {string} field', async function (field: string) {
    await this.registrationPage.fillOtherMandatoryFields(field);


});

Then('I should see the validation message {string} for the {string} field', async function(expectedMessage: string, field: string) {
        const errorLocator = await this.registrationPage.getErrorMessage(field);
        await expect(errorLocator).toContainText(expectedMessage);
});

