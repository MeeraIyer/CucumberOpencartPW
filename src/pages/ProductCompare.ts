import {test, Page, Locator, expect} from '@playwright/test'
import { ProductPage } from './ProductPage'
import { SearchResultsPage } from './SearchResultsPage'
import { BasePage } from "../pages/base/BasePage";

export class ProductComparePage extends BasePage{

   /* private readonly page:Page;
    private readonly comparisonHeader:Locator;
    private readonly productName:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.comparisonHeader = this.page.locator('div[id="content"] h1');
        this.productName = this.page.locator('tbody tr td a strong');

    }*/

    get comparisonHeader():Locator
    {
        return this.page.locator('div[id="content"] h1');
    }

    get productName():Locator
    {
        return this.page.locator('tbody tr td a strong');
    }
    public async IsProductCmpHdrExists()
    {
        try{
        return await this.getInnerText(this.comparisonHeader);
        }catch(error)
        {
            console.log(`Exception occured while getting Product Comparison header: ${error})`);
            throw(error);
        }
    }

    public async isProductCorrect(pName:string)
    {
        try{
        expect(await this.getTextContent(this.productName)).toContain(pName);
        }catch(error)
        {
            console.log(`Exception occured while verifying product name in comparison page: ${error})`);
            throw(error);
        }
    }

    public async isProductListed(productName: string) {
        try{
        const productCell = this.page.locator(
            `#content table.table-bordered td:has-text("${productName}")`
        );
        return productCell.count().then(c => c > 0);
        }catch(error)
        {
            console.log(`Exception occured while verifying product is listed in comparison page: ${error})`);
            throw(error);
        }
    }
}