import {expect, test} from "@playwright/test"

test("Interaction with inputs", async({page}) =>{
    await page.goto("https://www.testmuai.com/selenium-playground/simple-form-demo/");
    const messageInput = page.locator("//input[@id='user-message']");
   
    //if we can't able to see the field in image
    await messageInput.scrollIntoViewIfNeeded();
    
    // just confirm we target exact location before entering data.
    console.log('Before entering data: ' + await messageInput.getAttribute("placeholder"));
    expect(messageInput).toHaveAttribute("placeholder","Please enter your Message");
    
    //enter some input
    await messageInput.type("Hi Saniya");
    
    //check the result after entering data
    console.log('After entering data: ' + await messageInput.inputValue());

})

test("Sum of 2 number",async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/simple-form-demo/");
    const input1 = page.locator("//input[@id='sum1']");
    const input2 = page.locator("//input[@id='sum2']");

    const getValueBtn = page.locator("//button[normalize-space()='Get Sum']");
    let num1 = 274;
    let num2 = 676;

    await input1.type("" + num1);
    await input2.type ("" + num2);
    
    await getValueBtn.click()

    const result = page.locator("//p[@id='addmessage']");
    console.log(await result.textContent());

    let expectedResult = num1 + num2;
    expect(result).toHaveText("" + expectedResult);


})

test.only("Checkbox",async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/checkbox-demo/");
    //Find the location of checkbox and saw is it check or uncheck
    const singlecheckbox = page.locator("//label[normalize-space()='Click on check box']");
    expect(singlecheckbox).not.toBeChecked();
    
    // check and click both work to click on checkbox
    //click on checkbox 
    await singlecheckbox.check();
    expect(singlecheckbox).toBeChecked();

})