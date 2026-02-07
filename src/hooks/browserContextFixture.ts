import { Browser, BrowserContext, Page } from 'playwright';

class PageFixture {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
}

export const pageFixture = new PageFixture();
