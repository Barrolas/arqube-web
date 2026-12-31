import { Builder, type WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

export async function createDriver(): Promise<WebDriver> {
  const options = new chrome.Options();
  if (process.env.E2E_HEADED !== "1") {
    options.addArguments("--headless=new");
  }
  options.addArguments(
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--no-sandbox",
    "--window-size=1440,900",
  );

  if (process.env.CHROME_BIN) {
    options.setChromeBinaryPath(process.env.CHROME_BIN);
  }

  return new Builder().forBrowser("chrome").setChromeOptions(options).build();
}

export async function setViewport(
  driver: WebDriver,
  width: number,
  height: number,
) {
  await driver.manage().window().setRect({ width, height, x: 0, y: 0 });
}
