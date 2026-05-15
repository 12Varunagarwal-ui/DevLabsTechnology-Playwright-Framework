import { Before, After } from '@cucumber/cucumber';
import { BrowserManager } from '../utilities/BrowserManager';

Before(async function () {

    this.page = await BrowserManager.launchBrowser();
});

After(async function () {

    await BrowserManager.closeBrowser();
});