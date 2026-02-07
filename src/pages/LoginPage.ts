import {Page, expect, Locator} from '@playwright/test'
import { error } from 'console';
import { BasePage } from './base/BasePage';

export class LoginPage extends BasePage{

    /*private readonly page:Page;
    private readonly txtEmailaddress:Locator;
    private readonly txtPassowrd:Locator;
    private readonly btnLogin:Locator;
    private readonly txtErrormessage:Locator;
    //adding Forgot Password link
    private readonly lnkForgotpwd:Locator;

    constructor (page:Page)
    {
        this.page=page;
        this.txtEmailaddress=this.page.locator("#input-email");
        this.txtPassowrd=this.page.locator("#input-password");
        this.btnLogin=this.page.locator("input[value='Login']");
        this.txtErrormessage=this.page.locator(".alert.alert-danger.alert-dismissible");
        this.lnkForgotpwd=this.page.locator("div[class='form-group'] a");

    }*/

    public async myAccountVisible()
    {
            await this.page.waitForSelector('h2:has-text("My Account")', { timeout: 5000 });
       return await this.isLocatorVisible(this.page.locator('h2:has-text("My Account")'));
    }

    public async LoginFailedAlertVisible()
    {
        await this.page.waitForSelector('.alert.alert-danger.alert-dismissible', { timeout: 7000 });
         return await this.isLocatorVisible(this.page.locator('.alert.alert-danger.alert-dismissible'));
    }

    public async setEmail(email:string)
    {
        try{
        await this.typeTextSelector('#input-email', email);
        }catch(error){
            console.log("Exception occured while entering email address",error);
            throw(error);
        }
    }

    public async setPassword(password:string)
    {
        try{
        await this.typeTextSelector('#input-password', password);
        }catch(error){
            console.log("Exception occured while entering password",error);
            throw(error);
        } 
    }

    public async clickLogin()
    {
        try{
        await this.waitAndClickSelector("input[value='Login']");
        }catch(error){
            console.log("Exception occured while clicking Login button",error);
            throw(error);
        }
    }

    public async login(email:string, password:string)
    {
        try{
        await this.setEmail(email);
        await this.setPassword(password);
        await this.clickLogin();
        }catch(error){
            console.log("Exception occured while logging in",error);
            throw(error);
        }
    }

    public async getloginErrorMessage():Promise<null|string>
    {   
        try{
        return await this.getTextContent(this.page.locator(".alert.alert-danger.alert-dismissible"));
        }catch(error){
            console.log("Exception occured while getting login error message",error);
            throw(error);
        }

    }

    public async clickForgotPwd()
    {
         try{
              await this.waitAndClick(this.page.locator("div[class='form-group'] a"));
        }catch(error){
        console.log("Exception occured while clicking 'Forgot Password'",error)
        throw(error);
        }
        
    }

}