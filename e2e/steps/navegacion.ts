import { Given, Then, When } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import { By } from "selenium-webdriver";
import { setViewport } from "../support/browser.ts";
import { e2eUrl } from "../support/paths.ts";
import { waitForText, waitForUrl, waitForVisible } from "../support/wait.ts";
import type { BrowserWorld } from "../support/world.ts";

async function openPath(world: BrowserWorld, pathname: string) {
  await world.driver.get(e2eUrl(pathname));
}

Given("que abro la home", async function (this: BrowserWorld) {
  await openPath(this, "/");
  await waitForText(this.driver, "Arqube");
});

Given("que abro la home en el menú", async function (this: BrowserWorld) {
  await openPath(this, "/?vista=menu");
  await waitForVisible(this.driver, By.css('a[href*="/estudio"]'));
});

Given("que abro una ruta inexistente", async function (this: BrowserWorld) {
  await openPath(this, "/ruta-inexistente/");
  await waitForText(this.driver, "Esta página no está en el sistema.");
});

Given(
  "que uso una pantalla de {int} por {int}",
  async function (this: BrowserWorld, width: number, height: number) {
    await setViewport(this.driver, width, height);
  },
);

When("bajo hasta el final de la home", async function (this: BrowserWorld) {
  await this.driver.executeScript(
    "window.scrollTo(0, document.documentElement.scrollHeight);",
  );
});

When("abro la baldosa {string}", async function (this: BrowserWorld, name: string) {
  const tile = await waitForVisible(
    this.driver,
    By.xpath(`//a[contains(@href, '/')][.//span[normalize-space()='${name}']]`),
  );
  await tile.click();
});

When("vuelvo al menú con la marca", async function (this: BrowserWorld) {
  const mark = await waitForVisible(
    this.driver,
    By.css('a[aria-label="Volver al menú"]'),
  );
  await mark.click();
  await waitForUrl(this.driver, "vista=menu");
});

When("vuelvo al inicio desde el capítulo", async function (this: BrowserWorld) {
  const home = await waitForVisible(
    this.driver,
    By.xpath("//a[normalize-space()='Inicio']"),
  );
  await home.click();
});

When("elijo {string}", async function (this: BrowserWorld, label: string) {
  const link = await waitForVisible(
    this.driver,
    By.xpath(`//a[normalize-space()='${label}']`),
  );
  await link.click();
});

Then("veo el título {string}", async function (this: BrowserWorld, title: string) {
  const heading = await waitForVisible(
    this.driver,
    By.xpath(`//h1[normalize-space()='${title}']`),
  );
  assert.equal(await heading.isDisplayed(), true);
});

Then("veo el enlace {string}", async function (this: BrowserWorld, label: string) {
  const link = await waitForVisible(
    this.driver,
    By.xpath(`//a[normalize-space()='${label}']`),
  );
  assert.equal(await link.isDisplayed(), true);
});

Then("veo las flechas de scroll", async function (this: BrowserWorld) {
  const cue = await waitForVisible(
    this.driver,
    By.css('button[aria-label*="abrir el estudio"]'),
  );
  assert.equal(await cue.isDisplayed(), true);
});

Then("veo el menú del estudio", async function (this: BrowserWorld) {
  await waitForVisible(this.driver, By.css('a[href*="/estudio"]'));
  const hub = await waitForVisible(
    this.driver,
    By.css('button[aria-label="Volver al inicio"]'),
  );
  assert.equal(await hub.isDisplayed(), true);
});

Then("veo la baldosa {string}", async function (this: BrowserWorld, name: string) {
  const tile = await waitForVisible(
    this.driver,
    By.xpath(`//a[.//span[normalize-space()='${name}']]`),
  );
  assert.equal(await tile.isDisplayed(), true);
});

Then("veo el capítulo {string}", async function (this: BrowserWorld, title: string) {
  await waitForUrl(this.driver, "/estudio");
  const heading = await waitForVisible(
    this.driver,
    By.xpath(`//h1[normalize-space()='${title}']`),
  );
  assert.equal(await heading.isDisplayed(), true);
});

Then("veo el hero de la home", async function (this: BrowserWorld) {
  await waitForText(this.driver, "Soluciones creativas, digitales y de software");
  const contact = await waitForVisible(
    this.driver,
    By.xpath("//a[normalize-space()='Contacto']"),
  );
  assert.equal(await contact.isDisplayed(), true);
});

Then("veo el mensaje {string}", async function (this: BrowserWorld, message: string) {
  const copy = await waitForText(this.driver, message);
  assert.equal(await copy.isDisplayed(), true);
});

Then(
  "veo el enlace {string} en horizontal dentro del card",
  async function (this: BrowserWorld, label: string) {
    const link = await waitForVisible(
      this.driver,
      By.xpath(`//a[normalize-space()='${label}']`),
    );
    const layout = await this.driver.executeScript<{
      writingMode: string;
      insideCard: boolean;
      belowLead: boolean;
    }>(
      `
        const link = arguments[0];
        const card = link.closest('[class*="hero"]');
        const lead = [...document.querySelectorAll('p')].find((node) =>
          node.textContent?.includes('Soluciones creativas'),
        );
        const linkBox = link.getBoundingClientRect();
        const cardBox = card.getBoundingClientRect();
        const leadBox = lead.getBoundingClientRect();
        const style = getComputedStyle(link);
        return {
          writingMode: style.writingMode,
          insideCard:
            linkBox.left >= cardBox.left - 1 &&
            linkBox.right <= cardBox.right + 1 &&
            linkBox.top >= cardBox.top - 1 &&
            linkBox.bottom <= cardBox.bottom + 1,
          belowLead: linkBox.top >= leadBox.bottom - 1,
        };
      `,
      link,
    );

    assert.equal(layout.writingMode, "horizontal-tb");
    assert.equal(layout.insideCard, true);
    assert.equal(layout.belowLead, true);
  },
);

async function tileCenterY(world: BrowserWorld, name: string) {
  const tile = await waitForVisible(
    world.driver,
    By.xpath(`//a[.//span[normalize-space()='${name}']]`),
  );
  const box = await tile.getRect();
  return box.y + box.height / 2;
}

Then(
  "las baldosas {string} y {string} quedan arriba",
  async function (this: BrowserWorld, first: string, second: string) {
    const top = Math.max(
      await tileCenterY(this, first),
      await tileCenterY(this, second),
    );
    const core = await tileCenterY(this, "Creatividad");
    assert.ok(top < core, `${first} y ${second} deberían quedar sobre el núcleo`);
  },
);

Then(
  "las baldosas {string} y {string} quedan abajo",
  async function (this: BrowserWorld, first: string, second: string) {
    const bottom = Math.min(
      await tileCenterY(this, first),
      await tileCenterY(this, second),
    );
    const core = await tileCenterY(this, "Creatividad");
    assert.ok(bottom > core, `${first} y ${second} deberían quedar bajo el núcleo`);
  },
);
