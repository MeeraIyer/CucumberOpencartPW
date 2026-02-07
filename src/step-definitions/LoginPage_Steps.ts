import {Given, When, Then} from "@cucumber/cucumber";
import { pageFixture } from "../hooks/browserContextFixture";
import { expect } from "@playwright/test";
import {HomePage} from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { CucumberWorld } from "../world/CucumberWorld";

When('I type email address as {string}', async function(this: CucumberWorld,email: string) {

     await this.loginPage.setEmail(email);

});

When('I type password as {string}', async function(this: CucumberWorld,password: string) {

    await this.loginPage.setPassword(password);

});


When('I click on the Login button', async function(this: CucumberWorld) {

    await this.loginPage.clickLogin();
});

Then('I should see {string}', async function(this: CucumberWorld, expectedResult: string) {

    if(expectedResult === 'success')
    {
        expect(await this.loginPage.myAccountVisible()).toBeTruthy();
        //const accountHeader = this.page.locator('h2:has-text("My Account")');
        //await expect(accountHeader).toBeVisible({ timeout: 80000 });

    }
    else if(expectedResult === 'failure')
    {
        expect( await this.loginPage.LoginFailedAlertVisible()).toBeTruthy();
        expect(await this.loginPage.getloginErrorMessage()).toContain('Warning: No match for E-Mail Address and/or Password.');
    }
});


When('I click on the Forgotten Password link', async function(this: CucumberWorld) {

    await this.loginPage.clickForgotPwd();

});

Then('the user is logged in to the application with {string} and {string}', async function(this: CucumberWorld, email: string, password: string)
{
        await this.loginPage.login(email, password);

});


/*Then('I should be logged in successfully and see the My Account page', async () => {

    //wait for the header to be visible
    await pageFixture.page.waitForSelector('h2:nth-child(1)', { timeout: 80000 });
    expect(pageFixture.page.locator('h2:nth-child(1)')).toBeTruthy();

});

Then('I should see an error message indicating login failure', async () => {

    await pageFixture.page.waitForSelector('.alert.alert-danger.alert-dismissible', { timeout: 80000 });
    const alertMessage = await pageFixture.page.locator('div.alert.alert-danger.alert-dismissible').innerText();
    expect(alertMessage).toContain('Warning: No match for E-Mail Address and/or Password.');

});*/


/*Then('I should presented with message {string}', async(loginValidation: string)=>{

    const alert = pageFixture.page.locator('div.alert.alert-danger.alert-dismissible');
    const success = pageFixture.page.locator('h2:nth-child(1)');

    if(loginValidation === 'success')
    {
        await expect(success).toBeVisible();

    }else if(loginValidation === 'failure')
    {
        await expect(alert).toBeVisible();
    }

    

});*/