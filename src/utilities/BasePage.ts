import { Page } from 'playwright';

export class BasePage {

    page: Page;

    constructor(page: Page) {

        this.page = page;
    }

    async click(locator: string) {

        await this.page.locator(locator).click();
    }

    async type(locator: string, value: string) {

        await this.page.locator(locator).fill(value);
    }

    async getText(locator: string) {

        return await this.page.locator(locator).textContent();
    }
}