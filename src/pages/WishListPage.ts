import {Page, expect, Locator} from '@playwright/test'
import { BasePage } from "../pages/base/BasePage";


export class WishListPage extends BasePage{

   /* private readonly page:Page;
    private readonly myWishListHeader:Locator;
    private readonly nameOfproduct:Locator;



     constructor(page:Page)
    {
        this.page=page;
        this.myWishListHeader=this.page.locator('div[id="content"] h2');
        this.nameOfproduct=this.page.locator('table[class="table table-bordered table-hover"] tbody tr td:nth-child(2)');

    }*/

    get myWishListHeader():Locator
    {
        return this.page.locator('div[id="content"] h2');
    }
    get nameOfproduct():Locator
    {
        return this.page.locator('table[class="table table-bordered table-hover"] tbody tr td:nth-child(2)');
    }

    async isMyWishListExist()
    {
        try{
        return await this.isLocatorVisible(this.myWishListHeader);
        }catch(error)
        {
            console.log(`Exception occured while verifying My WishList header: ${error}`);
            throw(error);
        }
    }

    async verifyProductName(productName:string)
    {   
        try{
             const productCell = this.nameOfproduct.filter({ hasText: productName });
             await expect(productCell).toHaveText(productName);
        }catch(error)
        {
            console.log(`Product name does not match: ${error}`);
            throw(error);
        }
    }

}