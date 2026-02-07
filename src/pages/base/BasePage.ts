import { Page, Locator } from "@playwright/test";
//Load env variables from .env file
import { config as loadEnv } from "dotenv"
const env = loadEnv({ path: './env/.env' });
import { pageFixture } from "../../hooks/browserContextFixture";

const config = {
    width: parseInt(process.env.WIDTH || env.parsed?.BROWSER_WIDTH || '1920'),
    height: parseInt(process.env.HEIGHT || env.parsed?.BROWSER_HEIGHT || '1080'),
}

export class BasePage {
   protected page: Page;
   

    constructor(page: Page) {
       this.page = page;
   }


    //Promise<void> in TypeScript when you’re defining an async function that doesn’t explicitly return a value.
    public async navigate(url: string): Promise<void> {
        await this.page.goto(url, { timeout: 30000, waitUntil: 'domcontentloaded' });
    }

    public async waitAndClickByRole(role: string, name: string): Promise<void> {
        const element = await this.page.getByRole(role as any, { name: name });
        await element.click();
    }

    // Wait for the locator to be visible and then click on it
    public async waitAndClick(locator: Locator): Promise<void> {
        await locator.waitFor({ state: "visible" });
        await locator.click();
    }

    // Wait for the selector to be visible and then click on it
    public async waitAndClickSelector(selector: string): Promise<void> {
        await this.page.waitForSelector(selector);
        await this.page.click(selector);
    }

    public async isLocatorVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    public async typeText(locator: Locator, text: string) {
        await locator.waitFor({ state: "visible" });
        await locator.fill(text);
    }

    public async typeTextSelector(selector: string, text: string) {
        await this.page.waitForSelector(selector);
        await this.page.fill(selector, text);
    }

    public async getTextContent(locator: Locator): Promise<string | null> {
            return locator.textContent();
    }

    public async checkCheckbox(locator: Locator) {
    if (!(await locator.isChecked())) {
    await locator.check();
        }
    }
    
    public async hover(element: Locator | string) {
    const target =
      typeof element === 'string'
        ? this.page.locator(element)
        : element;

    await target.hover();
    }

    public async getInnerText(locator: Locator): Promise<string> {
        return await locator.innerText();
    }



     public async switchToNewTab(): Promise<void> {
        await this.page.context().waitForEvent("page"); //reintialise the page > new tab > page

        //Retrieve all current open pages (tabs)
        const allPages = await this.page.context().pages();
    
        //Assign the most recent tab to pageFixture.page
        pageFixture.page = allPages[allPages.length - 1];
    
        //Bring the newly assigned tab to the front (Make it active)
        await pageFixture.page.bringToFront();
    
        //Ensure the newly assigned tab is also fully maximised 
         await this.page.setViewportSize({ width: config.width, height: config.height });

    } 
}
