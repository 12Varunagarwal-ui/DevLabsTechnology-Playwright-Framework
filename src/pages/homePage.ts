import { BasePage } from '../utilities/BasePage';

export class HomePage extends BasePage {

   aboutUs = '#menu-item-20143';

    async clickAboutUs() {

        await this.page.waitForSelector(this.aboutUs);

        await this.page.locator(this.aboutUs).click();
    }
}