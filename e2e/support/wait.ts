import {
  By,
  error,
  type WebDriver,
  type WebElement,
} from "selenium-webdriver";

async function findVisible(
  driver: WebDriver,
  locator: By,
): Promise<WebElement | null> {
  const elements = await driver.findElements(locator);
  for (const element of elements) {
    try {
      if (await element.isDisplayed()) {
        return element;
      }
    } catch (caught) {
      if (caught instanceof error.StaleElementReferenceError) {
        continue;
      }
      throw caught;
    }
  }
  return null;
}

export async function waitForVisible(
  driver: WebDriver,
  locator: By,
  timeout = 15_000,
): Promise<WebElement> {
  const element = await driver.wait(async () => findVisible(driver, locator), timeout);
  if (!element) {
    throw new Error("No apareció el elemento esperado");
  }
  return element;
}

export async function waitForText(
  driver: WebDriver,
  text: string,
  timeout = 15_000,
) {
  return waitForVisible(
    driver,
    By.xpath(`//*[contains(normalize-space(.), '${text}')]`),
    timeout,
  );
}

export async function waitForUrl(
  driver: WebDriver,
  fragment: string,
  timeout = 15_000,
) {
  await driver.wait(async () => (await driver.getCurrentUrl()).includes(fragment), timeout);
}
