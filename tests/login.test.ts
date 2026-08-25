import{chromium, test} from "@playwright/test"

 test("login test demo", async()=>{

    const browser = await chromium.launch({
        headless:false
    });
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto("https://ecommerce-playground.lambdatest.io/");
    
    //hover on account to click on login
    await page.hover("//a[@role='button']//span[@class='title'][normalize-space()='My account']");
    //await page.click("text=Login"); 
    await page.click("'Login'")

    // Write email and Password and Logged in the account
    await page.fill("//input[@id='input-email']","saniyamurtaza46@gmail.com");
    await page.fill("//input[@id='input-password']", "Data@123");
    await page.click ("//input[@value='Login']");

    //wait for 5 second
    await page.waitForTimeout(5000);

    //open new tab
    const page1= await context.newPage();
    await page1.goto("https://playwright.dev/docs/");
    await page1.waitForTimeout(5000);

    //new browser open
    const newContext = await browser.newContext()
    const newPage = await newContext.newPage();
    await newPage.goto("https://playwright.dev/docs/intro/");
    await newPage.waitForTimeout(5000);

 })