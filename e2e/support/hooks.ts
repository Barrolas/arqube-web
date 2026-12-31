import {
  After,
  AfterAll,
  Before,
  BeforeAll,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import type { Server } from "node:http";
import { createDriver, setViewport } from "./browser.ts";
import { startStaticServer } from "./serve.ts";
import type { BrowserWorld } from "./world.ts";

setDefaultTimeout(30_000);

let server: Server | undefined;

BeforeAll(async () => {
  if (process.env.E2E_EXTERNAL_SERVER === "1") {
    return;
  }
  server = await startStaticServer();
});

AfterAll(async () => {
  if (!server) {
    return;
  }
  await new Promise<void>((resolve, reject) => {
    server?.close((error) => (error ? reject(error) : resolve()));
  });
  server = undefined;
});

Before(async function (this: BrowserWorld) {
  this.driver = await createDriver();
  await setViewport(this.driver, 1440, 900);
});

After(async function (this: BrowserWorld) {
  if (this.driver) {
    await this.driver.quit();
  }
});
