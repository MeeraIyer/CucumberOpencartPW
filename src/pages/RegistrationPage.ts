import { StringColorFormat } from '@faker-js/faker';
import {Page, expect, Locator} from '@playwright/test'
import { BasePage } from './base/BasePage';

export class RegistrationPage extends BasePage{

   /* private readonly page:Page;
    private readonly txtFirstname:Locator;
    private readonly txtLastname:Locator;
    private readonly txtEmail:Locator;
    private readonly txtTelephone:Locator;
    private readonly txtPassword:Locator;
    private readonly txtConfirmPassword:Locator;
    private readonly checkPolicy:Locator;
    private readonly Continuebtn:Locator;
    private readonly msgConfirmation:Locator;
    private readonly registerHeader:Locator;
    private readonly firstNameError: Locator;
    private readonly lastNameError: Locator;
    private readonly emailError: Locator;
    private readonly telephoneError: Locator;
    private readonly passwordError: Locator;
    private readonly confirmPasswordError: Locator;
    private readonly privacyPolicyError: Locator;


    constructor(page:Page)
    {
        this.page=page;
        this.txtFirstname=this.page.locator("#input-firstname");
        this.txtLastname=this.page.locator("#input-lastname");
        this.txtEmail=this.page.locator("#input-email");
        this.txtTelephone=this.page.locator("#input-telephone");
        this.txtPassword=this.page.locator("#input-password");
        this.txtConfirmPassword=this.page.locator("#input-confirm");
        this.checkPolicy=this.page.locator("input[value='1'][name='agree']");
        this.Continuebtn=this.page.locator("input[value='Continue']");
        this.msgConfirmation=this.page.locator("div[id='content'] h1");
        this.registerHeader=this.page.locator('div[id="content"] h1');
        
        // Error messages
        this.firstNameError = this.page.locator('#input-firstname + .text-danger');
        this.lastNameError = this.page.locator('#input-lastname + .text-danger');
        this.emailError = this.page.locator('#input-email + .text-danger');
        this.telephoneError = this.page.locator('#input-telephone + .text-danger');
        this.passwordError = this.page.locator('#input-password + .text-danger');
        this.confirmPasswordError = this.page.locator('#input-confirm + .text-danger');
        this.privacyPolicyError = this.page.locator('.alert.alert-danger');

    }*/

    async setFirstname(fname:string):Promise<void>
    {
        try{
            await this.typeTextSelector("#input-firstname", fname);
        }catch(error)
        {
            console.log(`Exception occurred while setting first name: ${error}`);
            throw(error);
        }
    }

    async setLastname(lname:string):Promise<void>
    {
        try{
            await this.typeTextSelector("#input-lastname", lname);
        }catch(error)
        {
            console.log(`Exception occurred while setting last name: ${error}`);
            throw(error);
        }
    }

    async setEmail(email:string):Promise<void>
    {
        try{
            await this.typeTextSelector("#input-email", email);
        }catch(error)
        {
            console.log(`Exception occurred while setting email: ${error}`);
            throw(error);
        }
    }

    async setTelephone(telephone:string):Promise<void>
    {
        try{
            await this.typeTextSelector("#input-telephone", telephone);
        }catch(error)
        {
            console.log(`Exception occurred while setting telephone: ${error}`);
            throw(error);
        }
    }

    async setPassword(password:string):Promise<void>
    {
        await this.typeTextSelector("#input-password", password);
    }
    async setConfirmPassword(confirmpwd:string):Promise<void>
    {
        await this.typeTextSelector("#input-confirm", confirmpwd);
    }

    async checkPrivacyPolicy():Promise<void>
    {
        try{
            await this.checkCheckbox(this.page.locator("input[value='1'][name='agree']"));
        }catch(error)
        {
            console.log(`Exception occurred while checking privacy policy: ${error}`);
            throw(error);
        }
    }

    async clickContinue():Promise<void>
    {
        try{
            await this.waitAndClick(this.page.locator("input[value='Continue']"));
        }catch(error)
        {
            console.log(`Exception occurred while clicking Continue button: ${error}`);
            throw(error);
        }
    }

    async getConfirmationMessage():Promise<string>
    {
        try{
            return await this.getTextContent(this.page.locator("div[id='content'] h1")) || "";
        }catch(error)
        {
            console.log(`Exception occurred while getting confirmation message: ${error}`);
            throw(error);
        }
    }

    get firstNameError(): Locator {
        return this.page.locator('#input-firstname + .text-danger');
    }

    get lastNameError(): Locator {
        return this.page.locator('#input-lastname + .text-danger');
    }

    get emailError(): Locator {
        return this.page.locator('#input-email + .text-danger');
    }

    get telephoneError(): Locator {
        return this.page.locator('#input-telephone + .text-danger');
    }

    get passwordError(): Locator {
        return this.page.locator('#input-password + .text-danger');
    }

    get confirmPasswordError(): Locator {
        return this.page.locator('#input-confirm + .text-danger');
    }

    get privacyPolicyError(): Locator {
        return this.page.locator('.alert.alert-danger');
    }

    get registerHeader(): Locator {
        return this.page.locator('div[id="content"] h1');
    }

    async completeRegistration(userData:{
        firstName:string;
        lastName:string;
        email:string;
        telephone:string;
        password:string
    }):Promise<void>
    {
        try{
        await this.setFirstname(userData.firstName);
        await this.setLastname(userData.lastName);
        await this.setEmail(userData.email);
        await this.setTelephone(userData.telephone);
        await this.setPassword(userData.password);
        await this.setConfirmPassword(userData.password);
        await this.checkPrivacyPolicy();
        await this.clickContinue();
        await expect(this.getConfirmationMessage()).toContain("Your Account Has Been Created!");
        }catch(error)
        {
            console.log(`Exception occurred while completing registration: ${error}`);
            throw(error);
        }

    }

    async leaveFieldBlank(field: string) {
        switch (field) {
            case "First Name":
                await this.setFirstname("");
                break;
            case "Last Name":
                await this.setLastname("");
                break;
            case "Email":
                await this.setEmail("");
                break;
            case "Telephone":
                await this.setTelephone("");
                break;
            case "Password":
                await this.setPassword("");
                break;
            case "Confirm Pass":
                await this.setConfirmPassword("");
                break;
            case "Privacy Policy":
                // Do nothing — simply do NOT check the checkbox
                break;
            default:
                throw new Error(`Unknown field: ${field}`);
        }
    }

    async fillOtherMandatoryFields(field:string) {
        try{
        if (field !== "First Name") await this.setFirstname("Meera");
        if (field !== "Last Name") await this.setLastname("Iyer");
        if (field !== "Email") await this.setEmail("sunshine@example.com");
        if (field !== "Telephone") await this.setTelephone("1234567890");
        if (field !== "Password") await this.setPassword("Password123");
        if (field !== "Confirm Pass") await this.setConfirmPassword("Password123");
        if (field !== "Privacy Policy") await this.checkPrivacyPolicy();
        }catch(error)
        {
            console.log(`Exception occurred while filling other mandatory fields: ${error}`);
            throw(error);
        }
    }

     async getErrorMessage(field: string) {
        switch (field) {
            case "First Name":
                return this.firstNameError;
            case "Last Name":
                return this.lastNameError;
            case "Email":
                return this.emailError;
            case "Telephone":
                return this.telephoneError;
            case "Password":
                return this.passwordError;
            case "Confirm Pass":
                return this.confirmPasswordError;
            case "Privacy Policy":
                return this.privacyPolicyError;
            default:
                throw new Error(`Unknown field: ${field}`);
        }
    }


}