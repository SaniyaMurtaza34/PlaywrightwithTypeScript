import {test} from "@playwright/test"

test("Select Dropdown",async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/select-dropdown-demo/");
    await page.selectOption("#select-demo", {
        //label:"Tuesday"
        //value:"Wednesday"
        index: 5
    })
    await page.waitForTimeout(3000);

})

test("Multi Select Dropdown",async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/select-dropdown-demo/");
    await page.selectOption("#multi-select", [{ 
        label: "Texas"
    },{
        index: 2
    },{
        value:"Washington" 
    }])
    await page.waitForTimeout(3000);

})

test("Bootstrap Dropdown",async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/jquery-dropdown-search-demo/");
    await page.click("#country+span");
    await page.locator("ul#select2-country-results").locator("li",
    {
        hasText: "Denmark"

    }).click();

})
//another way
test("Check another method of bootstrap",async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/jquery-dropdown-search-demo/");
    await selectCountry("Denmark");
    await selectCountry("Australia");
    await selectCountry("South Africa");
    
    async function selectCountry(countryName) {
        await page.click("#country+span");
        await page.locator("ul#select2-country-results").locator("li",
        {
            hasText: countryName

         }).click();
        
    }


    await page.waitForTimeout(3000);

})