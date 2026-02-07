import { fa } from '@faker-js/faker';
import {Page, expect, Locator} from '@playwright/test'
import { ProductPage } from './ProductPage';
import { ProductComparePage } from './ProductCompare';
import { BasePage } from "../pages/base/BasePage";



export class SearchResultsPage extends BasePage{

  /*  private readonly page:Page;
    private readonly searchPageHeader:Locator;
    private readonly searchProducts:Locator;
    private readonly compareProductbtn:Locator;
    private readonly compareProductSuccess:Locator;
    private readonly productComparisonlink:Locator;
    private readonly addwishListbtn:Locator;
    private readonly addProductToCartbtn:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.searchPageHeader=this.page.locator("div[id='content'] h1");
        //this.searchProducts=this.page.locator("h4>a");
        this.searchProducts=this.page.locator('h4>a');
        this.compareProductbtn=this.page.locator("button[data-original-title='Compare this Product']");
        this.compareProductSuccess=this.page.locator('//div[@class="alert alert-success alert-dismissible"]');
        this.productComparisonlink=this.page.locator('//div[@class="alert alert-success alert-dismissible"]/a[2]');
        this.addwishListbtn=this.page.locator("button[data-original-title='Add to Wish List']");
        this.addProductToCartbtn=this.page.getByText('Add to Cart', { exact: true });

    }*/

    get searchProducts():Locator
    {
        return this.page.locator('h4>a');
    }

    get addProductToCartbtn():Locator
    {
        return this.page.getByText('Add to Cart', { exact: true });
    }

    get compareProductbtn():Locator
    {
        return this.page.locator("button[data-original-title='Compare this Product']");
    }

    get compareProductSuccess():Locator
    {
        return this.page.locator('//div[@class="alert alert-success alert-dismissible"]');
    }

    get searchPageHeader():Locator
    {
        return this.page.locator("div[id='content'] h1");
    }

    get addWishListbtn():Locator
    {
        return this.page.locator("button[data-original-title='Add to Wish List']");
    }

    get productComparisonlink():Locator
    {
        return this.page.locator('//div[@class="alert alert-success alert-dismissible"]/a[2]');
    }

    get addToCartSuccess():Locator
    {
        return this.page.locator('//div[@class="alert alert-success alert-dismissible"]');
    }

    get addToCartSuccessAlert(): Locator {
        return this.page.locator("div.alert.alert-success.alert-dismissible");
    }

    async waitForAddToCartSuccess(): Promise<string | null> {
        try {
    await this.addToCartSuccessAlert.waitFor({
      state: "visible",
      timeout: 5000
    });

    const text = await this.addToCartSuccessAlert.textContent();
    return text?.trim() ?? null;

    } catch (error) {
    console.log("Success alert not found:", error);
    return null;
    }
}



    public async addToCartFromSearchResults(productName:string)
    {
         try{
            const count = await this.searchProducts.count();
            for(let i=0;i<count;i++)
            {
                const products = this.searchProducts.nth(i);
                //const addProductToCartbtn = this.addProductToCartbtn.nth(i);
                const title = (await products.textContent())?.trim();
                if(title === productName)
                {
                   // Add to Cart button for this specific product index
                const addToCartBtn = this.addProductToCartbtn.nth(i);

                await addToCartBtn.waitFor({ state: "visible", timeout: 5000 });
                await this.waitAndClick(addToCartBtn);

                }
            }
            console.log(`Product not found ${productName}`);
         }catch(error)
         {
            console.log(`Error hovering product: ${error}`);
         }
         return null;
    }   

    public async isSearchResultsPageExists():Promise<boolean>
    {
        try{
            const headerText = await this.getTextContent(this.searchPageHeader);
            return headerText?.includes('Search')?? false;
        }catch(error)
        {
            console.error('Error checking search results page visibility:', error);
            return false;
        }
    }

    public async isProductExists(productName:string):Promise<boolean>
    {
        try{
            const count = await this.searchProducts.count();
            for(let i=0;i<count;i++)
            {
                const products = this.searchProducts.nth(i);
                const title = await products.textContent();
                if(title?.trim() === productName)
                {
                    return true;
                }
            }

        }catch(error)
        {
            console.log(`Error checking product existence: ${error}`);
        }
        return false;
    }

    public async selectProducts(productName:string)
    {
         try{
            const count = await this.searchProducts.count();
            for(let i=0;i<count;i++)
            {
                const products = this.searchProducts.nth(i);
                const title = await this.getTextContent(products);
                if(title === productName)
                {
                    await this.waitAndClick(products);
                    return new ProductPage(this.page);
                }
            }
            console.log(`Product not found ${productName}`);
         }catch(error)
         {
            console.log(`Error selecting product: ${error}`);
         }
         return null;
    }   

        public async HoverCompareProduct(productName:string)
        {
         try{
            const count = await this.searchProducts.count();
            for(let i=0;i<count;i++)
            {
                const products = this.searchProducts.nth(i);
                const comparebtn = this.compareProductbtn.nth(i);
                const title = await this.getTextContent(products);
                if(title === productName)
                {
                    await this.hover(comparebtn);
                    const tooltipId = await comparebtn.getAttribute("aria-describedby");
                    return(this.page.locator(`#${tooltipId}`).innerText());

                }
            }
            console.log(`Product not found ${productName}`);
         }catch(error)
         {
            console.log(`Error hovering product: ${error}`);
         }
         return null;
    }   

        public async AddProductToWishList(productName:string)
        {
         try{
            const count = await this.searchProducts.count();
            for(let i=0;i<count;i++)
            {
                const products = this.searchProducts.nth(i);
                const wishListbtn = this.addWishListbtn.nth(i);
                const title = await this.getTextContent(products);
                if(title === productName)
                {
                    await this.waitAndClick(wishListbtn);
                    return await this.getTextContent(this.compareProductSuccess);

                }
            }
            console.log(`Product not found ${productName}`);
         }catch(error)
         {
            console.log(`Error hovering product: ${error}`);
         }
         return null;
    }   

       public async ClickCompareProduct(productName:string)
        {
            try{
            const count = await this.searchProducts.count();
            for(let i=0;i<count;i++)
            {
                const products = this.searchProducts.nth(i);
                const comparebtn = this.compareProductbtn.nth(i);
                const title = await this.getTextContent(products);
                if(title === productName)
                {
                    await this.waitAndClick(comparebtn);
                    return await this.getTextContent(this.compareProductSuccess);
                    
                }
            }
            console.log(`Product not found ${productName}`);
         }catch(error)
         {
            console.log(`Error hovering product: ${error}`);
         }
         return null;
        }

        public async clickProductComparisonLink()
        {
             try{
              await this.waitAndClick(this.productComparisonlink);
              return new ProductComparePage(this.page);
        }catch(error){
        console.log("Exception occured while clicking 'Compare Product'",error)
        throw(error);
        }

           
        }

       public async getProductCount()
        {
            try{
            return await this.searchProducts.count();
        }catch(error)
        {
            console.log(`Exception occurred while getting product count: ${error}`);
            throw(error);
        }
        }



}
