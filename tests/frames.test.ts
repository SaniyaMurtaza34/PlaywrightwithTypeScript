import{expect, test} from "@playwright/test"

test("Interaction with frames", async({page})=>{
    await page.goto("https://letcode.in/frame/");
    
    //Total Frame in the HTML
    const allframes = page.frames();
    console.log("No. of frames: " + allframes.length);

    //Enter detail in first frame
    const frame = page.frameLocator("#firstFr")
    await frame.locator("input[name='fname']").fill("Saniya")
    await frame.locator("input[name='lname']").fill("Murtaza")
    
    //Nested Frame
    const innerframe = frame.frameLocator("iframe[src='/innerframe']")
    await innerframe.locator("input[name='email']").fill("saniya@gmail.com")
    
    //Get Back to the First Frame
    await frame.locator("input[name='fname']").fill("Letcode")

    // Another method to enter details in first frame
    /* const myFrame= page.frame("firstFr");
    if (myFrame !=null){
        await myFrame.fill("input[name='fname']","Saniya");
    }
    await myFrame?.fill("input[name='fname']","Saniya");
    await myFrame?.fill("input[name='lname']","Murtaza");

    expect(await myFrame?.locator("p:has-text('You have entered Saniya Murtaza')").textContent()).toContain("You have entered")
 */

    // wait for 3 second
    await page.waitForTimeout(3000);

})