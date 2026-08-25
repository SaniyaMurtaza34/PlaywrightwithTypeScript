import{test} from "@playwright/test"

test.only("Interact with multiples tabs", async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/window-popup-modal-demo/");
    
    //print the main page Url
    //console.log(page.url());

    const [multiPage] = await Promise.all([
        page.waitForEvent("popup"),
        page.click("//a[normalize-space()='Follow Twitter & Facebook']")
    ])

    // for load
    await multiPage.waitForLoadState();

    //find the length
    const pages = multiPage.context().pages();
    console.log('No of tabs: '+ pages.length);

 
    //find the urls
    pages.forEach(tab=>{
        console.log(tab.url());
    })

    let facebookPage;

    for(let index = 0; index<pages.length; index++){

        const url = pages[index].url()
        if(url== "https://www.facebook.com/testmuai/"){
            facebookPage =pages[index]
        }
    }

    const text = await facebookPage?.textContent("//span[@class='x1lliihq x6ikm8r x10wlt62 x1n2onr6 xg8j3zb']")
    console.log(text);

    //await pages[1].fill("","saniya"); 
})

test("Single windows", async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/window-popup-modal-demo/");
    
    //print the main page Url
    console.log(page.url());

    //open small tab in the main tab

    const [newWindow] = await Promise.all([
        page.waitForEvent("popup"),
        page.click("//a[normalize-space()='Follow On Twitter']")
    ]);

    //print the another window url 
    console.log(newWindow.url());

})