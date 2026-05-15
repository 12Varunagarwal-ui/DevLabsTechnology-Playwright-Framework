import { Given, When } from '@cucumber/cucumber';
import { HomePage } from '../pages/homePage';

let homePage: HomePage;

Given('User launches website', async function () {

    await this.page.goto('https://devlabstechnology.com');

    homePage = new HomePage(this.page);
});

When('User clicks About Us', async function () {

    await homePage.clickAboutUs();
});