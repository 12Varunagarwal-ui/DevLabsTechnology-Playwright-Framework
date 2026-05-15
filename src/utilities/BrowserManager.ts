import { chromium, Browser, Page } from 'playwright';

export class BrowserManager {

    static browser: Browser;
    static page: Page;

    static async launchBrowser() {

        this.browser = await chromium.launch({

            headless: false
        });

        const context = await this.browser.newContext();

        this.page = await context.newPage();

        return this.page;
    }

    static async closeBrowser() {

        await this.browser.close();
    }
}