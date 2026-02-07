import {Page, expect, Locator} from '@playwright/test'
import { error } from 'console';
import { BasePage } from './base/BasePage';

export class HomePage extends BasePage{



    public async navigateToHomePage(url:string)
    {
        try{
            await this.page.goto(url,  { waitUntil: "domcontentloaded", timeout: 30000 });
        }catch(error)
        {
            throw(`Error navigating to Home Page: ${error}`);
        }
    }

    public async isHomePageExists(){
        try{
        let title:string = await this.page.title();
        if(title)
        {
            return true;
        }
        return false;
        }catch(error)
        {
            console.log(`Home Page not found: ${error}`);
            throw(error);
        }
    }
    

    public async clickMyAccountLink()
    {
        try{
              await this.waitAndClickSelector('a[title="My Account"] span[class="hidden-xs hidden-sm hidden-md"]');
        }catch(error){
        console.log("Exception occured while clicking 'My Account'",error)
        throw(error);
        }
    }

    public async clickRegisterLink()
    {
        try{
            await this.waitAndClickByRole('link', 'Register');
        }catch(error){
            console.log(`Exception occured while clicking Register: ${error}`);
            throw(error);
        }
    }

    public async clickloginLink()
    {
        try{
                await this.waitAndClickByRole('link', 'Login');
        }catch(error)
        {
            console.log(`Exception occured while clicking login link: ${error}`);
            throw(error);
        }
    }

    public async enterProductName(pName:string)
    {
        try{
            await this.typeTextSelector('input[placeholder="Search"]', pName);
        }catch(error)
        {
            console.log(`Exception occured while entering product name: ${error}`);
            throw(error);
        }
    }

    public async clickSearchButton()
    {
        try{
                await this.waitAndClickSelector('button[class="btn btn-default btn-lg"]');
        
        }catch(error)
        {
            console.log(`Exception occured while clicking on Search button: ${error}`);
            throw(error);
        }
    }
    get featuredProd() {
    return this.page.locator('h4 > a');
    }

    get addToWishListButtons() {
    return this.page.locator("button[data-original-title='Add to Wish List']");
    }

    get wishListConfirmMsg() {
    return this.page.locator(".alert.alert-success.alert-dismissible");
    }


    public async isStoreLogoexists()
    {
        try{

            return await this.isLocatorVisible(this.page.locator('//a[normalize-space()="Qafox.com"]'));

        }catch(error)
        {
            console.log(`Confirmation message not found: ${error}`);
            return false;

        }
    }

    public async clickStoreLogo()
    {
         try{
            await this.waitAndClick(this.page.locator('//a[normalize-space()="Qafox.com"]'));

        }catch(error)
        {
            console.log(`Exception occured while clicking on Store Logo: ${error}`);
            throw(error);
        }

        
    }

    async scrollToBottom()
    {
        try{
            await this.page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
        });
        }catch(error)
        {
            console.log(`Exception occured while scrolling to the bottom: ${error}`);
            throw(error);
        }
        

    }

    public async isFeaturedSectionExists()
    {
        try{
            return await this.isLocatorVisible(this.page.locator('div[id="content"] h3'));

        }catch(error)
        {
            console.log(`Featured section not found: ${error}`);
            return false;

        }
        
    }


    async clickAddWishListFeatured(pName:string)
    {
            try{
                const count = await this.featuredProd.count();
            for(let i=0;i<count;i++)
            {
                const products = this.featuredProd.nth(i);
                const wishList = this.addToWishListButtons.nth(i);
                const title = await products.textContent();
                if(title === pName)
                {
                    await wishList.click();
                    return await this.wishListConfirmMsg.innerText();
                    
                }
            }
            console.log(`Product not found ${pName}`);
         }catch(error)
         {
            console.log(`Error hovering product: ${error}`);
         }
         return null;
    }

}

