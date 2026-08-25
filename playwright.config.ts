import { PlaywrightTestConfig} from '@playwright/test';

const config: PlaywrightTestConfig={
    testMatch: ["tests/datepicker.test.ts"],
    use: {
        headless: false,
        screenshot:"on",
        video: "on",
        launchOptions:{
            slowMo: 2000
        }
    },
    retries:0,
    //Playwright reporting part check 
    reporter: [["dot"], ["json",{
        outputFile: "jsonReports/jsonReport.json"
    }],["html",{
        open: "never"
    }]]
};

export default config;
