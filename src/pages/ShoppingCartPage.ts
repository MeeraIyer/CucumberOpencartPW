import { Page, Locator } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage'; // Import CheckoutPage if needed
import { BasePage } from './base/BasePage';

export class ShoppingCartPage extends BasePage{
/*private readonly page: Page;
    
    // Locators using CSS selectors
    private readonly lblTotalPrice: Locator;
    private readonly btnCheckout: Locator;
    private readonly shoppingCartHeader:Locator;
    private readonly shoppingCartbtn:Locator;
    private readonly continuebtn:Locator;
    private readonly productName: Locator;

    constructor(page: Page) {
        this.page = page;
        
        // Initialize locators with CSS selectors
        this.lblTotalPrice = this.page.locator("//*[@id='content']/div[2]/div/table//strong[text()='Total:']//following::td");
        this.btnCheckout = this.page.locator("a[class='btn btn-primary']");
        this.shoppingCartHeader=this.page.locator('div[id="content"] h1');
        this.continuebtn=this.page.locator('a[class="btn btn-default"]');
        this.productName = this.page.locator('#content table.table-bordered td.text-left a');
        this.shoppingCartbtn=this.page.locator('a[title="Shopping Cart"] i[class="fa fa-shopping-cart"]');
    }*/

    /**
     * Get the total price from the shopping cart
     * @returns Promise<string | null> - The total price text
     */

    get lblTotalPrice():Locator
    {
        return this.page.locator("//*[@id='content']/div[2]/div/table//strong[text()='Total:']//following::td");
    }

    get btnCheckout():Locator
    {
        return this.page.locator("a[class='btn btn-primary']");
    }

    get shoppingCartHeader():Locator
    {
        return this.page.locator('div[id="content"] h1');
    }

    get continuebtn():Locator
    {
        return this.page.locator('a[class="btn btn-default"]');
    }

    get productName(): Locator
    {
        return this.page.locator('#content table.table-bordered td.text-left a');
    }

    get shoppingCartbtn():Locator
    {
        return this.page.locator('a[title="Shopping Cart"] i[class="fa fa-shopping-cart"]');
    }

    public async getTotalPrice(): Promise<string | null> {
        try {
            return await this.getTextContent(this.lblTotalPrice);
        } catch (error) {
            console.log(`Unable to retrieve total price: ${error}`);
            return null;
        }
    }

    /**
     * Click on the Checkout button
     * @returns Promise<CheckoutPage> - CheckoutPage instance
     */
    public async clickOnCheckout(): Promise<CheckoutPage> {
        try{
        await this.waitAndClick(this.btnCheckout);
        return new CheckoutPage(this.page);
        }catch(error)
        {
            console.log(`Exception occured while clicking Checkout button: ${error}`);
            throw(error);
        }
    }

    /**
     * Verify if shopping cart page is loaded
     * @returns Promise<boolean> - true if page is loaded
     */
    public async isPageLoaded(): Promise<boolean> {
        try {
            return await this.isLocatorVisible(this.shoppingCartHeader);
        } catch (error) {
            return false;
        }
    }

    public async verifyShoppingCart()
    {
        try{
        return await this.getTextContent(this.shoppingCartHeader);
        }catch(error)
        {
            console.log(`Exception occurred while verifying shopping cart: ${error}`);
            throw(error);
        }
    }

    public async clickContinuebtn()
    {
        try{
        await this.waitAndClick(this.continuebtn);
        }catch(error)
        {
            console.log(`Exception occurred while clicking Continue button: ${error}`);
            throw(error);
        }
    }

    public async isProductInCart(productName: string): Promise<boolean> {
        try{
        const productCell = this.productName.filter({ hasText: productName });
        return await this.isLocatorVisible(productCell);
        }catch(error)
        {
            console.log(`Exception occurred while checking if product is in cart: ${error}`);
            throw(error);
        }
    }

    public async clickOnShoppingCartHeader()
    {
        try{
        await this.waitAndClick(this.shoppingCartHeader);
        }catch(error)
        {
            console.log(`Exception occurred while clicking Shopping Cart header: ${error}`);
            throw(error);
        }
    }

    public async clickOnShoppingCartbtn()
    {
        try{
        await this.waitAndClick(this.shoppingCartbtn);
        }catch(error)
        {
            console.log(`Exception occurred while clicking Shopping Cart button: ${error}`);
            throw(error);
        }
    }
}
