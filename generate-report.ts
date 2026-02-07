import fs from "fs";
import reporter, { Options } from "cucumber-html-reporter";

const screenshotDir = "reports/screenshots";

if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}


const options: Options = {
  theme: "bootstrap",
  jsonFile: "reports/report.json",
  output: "reports/report.html",
  screenshotsDirectory: screenshotDir,
  storeScreenshots: true,
  reportSuiteAsScenarios: true,
  launchReport: false,
  metadata: {
    Browser: "Chromium",
    Platform: process.platform,
    Executed: "Local"
  }
};

reporter.generate(options);
