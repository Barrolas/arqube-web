import { By, until, type WebDriver, type WebElement } from "selenium-webdriver";

export async function waitForText(
  driver: WebDriver,
  text: string,
  timeout = 15_000,
) {
  await driver.wait(until.elementLocated(By.xpath(`//*[contains(normalize-space(.), '${text}')]`)), timeout);
  const element = await driver.findElement(
    By.xpath(`//*[contains(normalize-space(.), '${text}')]`),
  );
  await driver.wait(until.elementIsVisible(element), timeout);
  return element;
}

export async function waitForVisible(
  driver: WebDriver,
  locator: By,
  timeout = 15_000,
): Promise<WebElement> {
  const element = await driver.wait(until.elementLocated(locator), timeout);
  await driver.wait(until.elementIsVisible(element), timeout);
  return element;
}

export async function waitForUrl(
  driver: WebDriver,
  fragment: string,
  timeout = 15_000,
) {
  await driver.wait(async () => (await driver.getCurrentUrl()).includes(fragment), timeout);
}
