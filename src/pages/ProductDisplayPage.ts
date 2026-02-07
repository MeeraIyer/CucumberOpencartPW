import {test, Page, Locator, expect} from '@playwright/test'
import { ProductPage } from './ProductPage'
import { SearchResultsPage } from './SearchResultsPage'
import { BasePage } from "../pages/base/BasePage";

export class ProductDisplayPage extends BasePage{

   /* private readonly page:Page;
    private readonly addToWishlistbtn:Locator;
    private readonly WishListCnfrmMsg:Locator;
    private readonly wishListlink:Locator;
    private readonly shoppingCartlink:Locator;
    private readonly addToCartCnfrmMsg:Locator;


    constructor(page:Page)
    {
        this.page=page;
        this.addToWishlistbtn=this.page.locator("button[data-original-title='Add to Wish List']");
        this.WishListCnfrmMsg=this.page.locator(".alert.alert-success.alert-dismissible");
        this.wishListlink=this.page.locator('div[class="alert alert-success alert-dismissible"] a:nth-child(3)');
        this.shoppingCartlink=this.page.locator('div[class="alert alert-success alert-dismissible"] a:nth-child(2)');
        this.addToCartCnfrmMsg=this.page.locator(".alert.alert-success.alert-dismissible");
    }*/

    get addToWishlistbtn():Locator
    {
        return this.page.locator("button[data-original-title='Add to Wish List']");
    }

    get WishListCnfrmMsg():Locator
    {
        return this.page.locator(".alert.alert-success.alert-dismissible");
    }
    
    get addToCartCnfrmMsg():Locator
    {
        return this.page.locator(".alert.alert-success.alert-dismissible");
    }

    get wishListlink():Locator
    {
        return this.page.locator('div[class="alert alert-success alert-dismissible"] a:nth-child(3)');
    }

    get shoppingCartlink():Locator
    {
        return this.page.locator('div[class="alert alert-success alert-dismissible"] a:nth-child(2)');
    }

    async clickAddWishListButton()
    {
        try{
        await this.waitAndClick(this.addToWishlistbtn);
        }catch(error)
        {
            console.log(`Exception occured while clicking Add to WishList button: ${error}`);
            throw(error);
        }
    } 

    public async isWishListsuccess()
    {
        try{
        return await this.getTextContent(this.WishListCnfrmMsg);
        }catch(error)
        {
            console.log(`Exception occured while verifying Add to WishList success message: ${error}`);
            throw(error);
        }
    }

    public async isAddToCartSuccess()
    {
    try{
        return await this.getTextContent(this.addToCartCnfrmMsg);
    } catch (error) {
        console.log(`Add to Cart success message not found or disappeared: ${error}`);
        return null;
    }

    }

    public async clickWishListlink()
    {
        try{
        await this.waitAndClick(this.wishListlink);
        }catch(error)
        {
            console.log(`Exception occured while clicking Wish List link: ${error}`);
            throw(error);
        }
    }
    
    public async clickShoppingCartlink()
    {
        try{
        await this.waitAndClick(this.shoppingCartlink);
        }catch(error)
        {
            console.log(`Exception occured while clicking Shopping Cart link: ${error}`);
            throw(error);
        }
    }


}
