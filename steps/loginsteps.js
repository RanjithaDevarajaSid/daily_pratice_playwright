const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

let browser;
let context;
let page;

Given('I launch the application', async () => {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();     // create a new browser context
  page = await context.newPage();            // create a new page inside the context
  await page.goto('https://www.saucedemo.com');
});

When('I enter valid username and password', async () => {
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
});

When('I click on the login button', async () => {
  await page.click('#login-button');
});

Then('I should be redirected to the home page', async () => {
  await page.waitForURL('https://www.saucedemo.com/inventory.html');  // fixed URL
  await browser.close();
});
