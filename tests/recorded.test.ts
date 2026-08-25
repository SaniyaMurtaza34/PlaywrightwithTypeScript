import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

   //paste url 
  await page.goto('https://ecommerce-playground.lambdatest.io/');

  //await page.getByRole('button', { name: 'My account' }).click();

  //hover on account to click on login
  await page.hover("//a[@role='button']//span[@class='title'][normalize-space()='My account']");

  await page.getByRole('link', { name: 'Login', exact: true }).click();
  await page.getByRole('textbox', { name: 'E-Mail Address' }).click();
  await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('saniyamurtaza46@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Data@123');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: ' Edit your account' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Saniya');
  await page.getByRole('button', { name: 'Continue' }).click();
  
  //hover on account to click on login
  await page.hover("//a[@role='button']//span[@class='title'][normalize-space()='My account']");
  await page.getByRole('link', { name: 'Logout', exact: true }).click();

  await page.waitForTimeout(5000);
});