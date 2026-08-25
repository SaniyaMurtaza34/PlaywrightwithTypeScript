import {expect, test} from "@playwright/test"

test("Handle alert box",async({page})=>{

    await page.goto("https://testpages.eviltester.com/pages/basics/alerts-javascript/");
    
    //handle alert box
    page.on("dialog", async (alert) => {
        const text = alert.message();
        console.log(text);
        await alert.accept();
    });
    //find the location of button
    await page.locator("//button[@id='alertexamples']").click();
    //await page.locator("button:has-text('Click Me')").nth(2).click();
})
test("Handle confirm alert box",async({page})=>{

    await page.goto("https://testpages.eviltester.com/pages/basics/alerts-javascript/");
    
    //handle comfirm alert box
    page.on("dialog", async (alert) => {
        const text = alert.message();
        console.log(text);
        await alert.dismiss();
    });
    //find the location of button
    await page.locator("//button[@id='confirmexample']").click();
    await expect(page.locator("id=confirmretval")).toContainText("false")
})

test("Handle prompt alert box",async({page})=>{

    await page.goto("https://testpages.eviltester.com/pages/basics/alerts-javascript/");
    
    //handle prompt alert box
    page.on("dialog", async (alert) => {
        const text = alert.defaultValue();
        console.log(text);
        await alert.accept("Saniya");
    });
    //find the location of button
    await page.locator("//button[@id='promptexample']").click();
    await expect(page.locator("id=promptretval")).toContainText("Saniya");
})

test("Modal Alert",async({page})=>{

    await page.goto("https://testpages.eviltester.com/pages/basics/alerts-javascript/");


})