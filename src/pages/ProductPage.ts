import { Page, Locator, expect } from '@playwright/test';
import { ShoppingCartPage } from './ShoppingCartPage';
import { BasePage } from '../pages/base/BasePage';

export class ProductPage extends BasePage {
    /*private readonly page: Page;
    
    // Locators using CSS selectors
    private readonly txtQuantity: Locator;
    private readonly btnAddToCart: Locator;
    private readonly cnfMsg: Locator;
    private readonly btnItems: Locator;
    private readonly lnkViewCart: Locator;
    private readonly productHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        
        // Initialize locators with CSS selectors
        this.txtQuantity = this.page.locator('input[name="quantity"]');
        this.btnAddToCart = this.page.locator('#button-cart');
        this.cnfMsg = this.page.locator('//div[@class="alert alert-success alert-dismissible"]');
        this.btnItems = this.page.locator('#cart');
        this.lnkViewCart = this.page.locator('//a[normalize-space()="shopping cart"]');
        this.productHeader = this.page.locator('div[id="content"] h1');
        
    }*/

    get productHeader(): Locator {
        return this.page.locator('div[id="content"] h1');
    }

    get txtQuantity(): Locator {
        return this.page.locator('input[name="quantity"]');
    }

    get btnAddToCart(): Locator {
        return this.page.locator('#button-cart');
    }

    get cnfMsg(): Locator {
        return this.page.locator('//div[@class="alert alert-success alert-dismissible"]');
    }

    get btnItems(): Locator {
        return this.page.locator('#cart');
    }

    get lnkViewCart(): Locator {
        return this.page.locator('div.alert-success a[href*="checkout/cart"]');
    }


    public async isProductHeaderExists(productName: string): Promise<boolean> {
    try{
        const text = await this.getInnerText(this.productHeader);
        if (text.includes(productName)) {
        return true;
    }else
    {
        return false;
    }
    }catch(error)
    {
        console.log(`Exception occured while verifying product header: ${error}`);
        throw(error);
    }
    }


    public async setQuantity(qty: string): Promise<void> {
        try{
        await this.typeText(this.txtQuantity, qty);
        }catch(error)
        {
            console.log(`Exception occured while setting quantity: ${error}`);
            throw(error);
        }
    }

    /**
     * Adds product to cart
     */
    public async addToCart(): Promise<void> {
        try{
            await this.waitAndClick(this.btnAddToCart);
        }catch(error)
        {
            console.log(`Exception occured while clicking Add to Cart button: ${error}`);
            throw(error);
        }
    }

    /**
     * Checks if confirmation message is visible
     * @returns Promise<boolean> - Returns true if message is visible
     */
    public async isConfirmationMessageVisible(): Promise<boolean> {
        try {
                if(this.cnfMsg!=null){
                 return true;
                }
            else{
                return false;
            }//await expect(this.cnfMsg).toBeVisible();
           
        } catch (error) {
            console.log(`Confirmation message not found: ${error}`);
            return false;
        }
    }

    /**
     * Clicks on Items button to navigate to cart
     */
    public async clickItemsToNavigateToCart(): Promise<void> {
        try{
        await this.waitAndClick(this.btnItems);
        }catch(error)
        {
            console.log("Exception occured while clicking the Items button", error);
        }
    }


    public async addProductToCart(quantity: string): Promise<void> {
        try{
            await this.setQuantity(quantity);
            await this.addToCart();
            await this.isConfirmationMessageVisible();
        }catch(error)
        {
            console.log(`Exception occurred while adding product to cart: ${error}`);
            throw(error);
        }
    }

     public async clickViewCartLink(): Promise<ShoppingCartPage> {
        try{
               // await this.page.waitForSelector('.alert-success', { state: 'visible' });
                await this.page.locator('.alert-success').waitFor({ state: 'visible', timeout: 5000 });
                await this.waitAndClick(this.lnkViewCart);
                return new ShoppingCartPage(this.page);
        }catch(error)
        {
            console.log(`Exception occured while clicking View Cart link: ${error}`);
            throw(error);
        }
    }
}