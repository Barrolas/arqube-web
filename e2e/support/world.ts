import { World, setWorldConstructor, type IWorldOptions } from "@cucumber/cucumber";
import type { WebDriver } from "selenium-webdriver";

export class BrowserWorld extends World {
  driver!: WebDriver;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(BrowserWorld);
