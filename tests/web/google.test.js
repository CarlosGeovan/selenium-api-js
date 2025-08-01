const { Builder, By } = require('selenium-webdriver');
const { expect } = require('chai');

describe('Google Page', function() {
  let driver;

  before(async function() {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function() {
    await driver.quit();
  });

  it('should have Google in the title', async function() {
    await driver.get('https://www.google.com');
    const title = await driver.getTitle();
    expect(title).to.include('Google');
  });
});