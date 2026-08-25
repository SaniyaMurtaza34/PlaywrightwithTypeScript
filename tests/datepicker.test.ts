import {test} from "@playwright/test"
import moment from "moment";

test("interaction with datepicker using fill function", async({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/bootstrap-date-picker-demo/");
    let date = "07-03-2000"
    
    //await page.click("#datepicker");
    await page.fill("//input[@placeholder='Start date']", date);
    await page.waitForTimeout(3000);
})

test.only("calender using moment", async({page})=>{
    await page.goto("https://www.globalsqa.com/demo-site/datepicker/");
    //let date = ""

    //select prev date month and year
    await SelectDate(15, "December 2017");
    await page.reload();
    //select next date month and year
    await SelectDate(5, "May 2027");
    await page.reload();
    //select current date month and year
    await SelectDate(12, "August 2026");
    await page.reload();
    


    await page.waitForTimeout(3000);

    async function SelectDate(date:number, dateToSelect:string) {

        //click on the date picker field
        await page.click("id=datepicker");
        
        //locate the month and year
        const mmYY = page.locator("//div[@class='flatpickr-calendar hasTime animate arrowTop open']//span[@title='Scroll to increment'][normalize-space()='August']");
        //locate the prev icon
        const prev = page.locator("//div[@class='flatpickr-calendar hasTime animate arrowTop open']//span[@class='flatpickr-prev-month']//*[name()='svg']");
        //locate the next icon
        const next = page.locator("//div[@class='flatpickr-calendar hasTime animate arrowTop open']//span[@class='flatpickr-next-month']");

        // select the date 
        await prev.click();
        //await page.click("");

        const data = mmYY.textContent();
        console.log("data: " + data);

        //select the previous month by using while loop
        // let dateToSelect: string = "March 2022";


        // const thismonth = moment(dateToSelect, "MMMM YYYY").isBefore();
        // console.log("Current Month?  " + thismonth);

        // await page.waitForTimeout(5000);
        
        // while ((await mmYY.textContent())?.trim() != dateToSelect) {
        
        //     if (thismonth) {
        //         await prev.click();
        //     }
        //     else {

        //         await next.click();
        //     }
        // }
        await page.click(`//a[normalize-space()='${date}']`)
    }
})