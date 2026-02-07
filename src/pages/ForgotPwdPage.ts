import {Page, Locator, expect} from '@playwright/test'
import { BasePage } from './base/BasePage';
import { CucumberWorld } from '../world/CucumberWorld';

export class ForgotPwdPage extends BasePage{

   /* private readonly page:Page;
    private readonly txtEmail:Locator;
    private readonly btnContinue:Locator;
    private readonly emailwarningMsg:Locator;
    private readonly emailSuccessMsg:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.txtEmail=this.page.locator("#input-email");
        this.btnContinue=this.page.locator("input[value='Continue']");
        this.emailwarningMsg=this.page.locator(".alert.alert-danger.alert-dismissible");
        this.emailSuccessMsg=this.page.locator(".alert.alert-success.alert-dismissible");
    }*/

    public async enterEmail(email:string)
    {
        try{
            await this.typeTextSelector("#input-email", email);
        }catch(error)
        {
            console.log(`Exception occured while entering email id: ${error}`);
            throw(error);
        }

        
    }

    public async clickContinue()
    {
         try{
             await this.waitAndClickSelector("input[value='Continue']");

        }catch(error)
        {
            console.log(`Exception occured while clicking on Continue button: ${error}`);
            throw(error);
        }

       
    }

    public async emailSuccess()
    {
        try{
        return await this.getTextContent(this.page.locator(".alert.alert-success.alert-dismissible"));
        }catch(error)
        {
            console.log(`Exception occured while getting success message: ${error}`);
            throw(error);
        }
    }

    public async emailWarning()
    {
        try{
        return await this.getTextContent(this.page.locator(".alert.alert-danger.alert-dismissible"));
        }catch(error)
        {
            console.log(`Exception occured while getting warning message: ${error}`);
            throw(error);
        }
    }
}