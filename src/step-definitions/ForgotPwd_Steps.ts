import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import {HomePage} from '../pages/HomePage';
import { ForgotPwdPage } from '../pages/ForgotPwdPage';
import { CucumberWorld } from "../world/CucumberWorld";

When('I type an email address as {string}', async function (this: CucumberWorld, email: string) {
    
    await this.forgotPwdPage.enterEmail(email);
});

When('I click on the Continue button', async function (this: CucumberWorld) {
    await this.forgotPwdPage.clickContinue();
});

Then('I should see correct confirmation message {string}', async function(this: CucumberWorld, expectedMessage: string) {

        if (expectedMessage === "Success") {
             const successMsg = await this.forgotPwdPage.emailSuccess();
             expect(successMsg).toContain('link has been sent your email address.')
        } else if (expectedMessage === "Failure") {
            const warningMsg = await this.forgotPwdPage.emailWarning();
            expect(warningMsg).toContain('Warning');
        }
    }
);
