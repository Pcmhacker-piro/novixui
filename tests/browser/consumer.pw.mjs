import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

for (const width of [390, 1280]) {
  test("preferences at " + width + "px", async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    const reference = await page.context().newPage();
    for (const target of [reference, page]) {
      await target.setViewportSize({ width, height: 800 });
      await target.goto(target === reference ? "http://127.0.0.1:4175/" : "/");
      await expect(
        target.getByRole("heading", { name: "Preferences" }),
      ).toBeVisible();
      await target.evaluate(() => document.fonts.ready.then(() => undefined));
    }
    const input = page.getByRole("textbox", { name: "Display name" });
    const theme = page.getByRole("switch", { name: "Dark mode" });
    const save = page.getByRole("button", { name: "Save", exact: true });
    const undo = page.getByRole("button", { name: "Undo" });
    await expect(input).toHaveValue("Alex");
    // A flex item computes inline-flex to flex. Check the rendered size too.
    await expect(save).toHaveCSS("display", "flex");
    await expect(save).toHaveCSS("height", "36px");
    await expect(undo).toBeDisabled();
    const surface = page.getByRole("main");
    const light = await surface.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );

    for (const mode of ["light", "dark"]) {
      if (mode === "dark") {
        await reference.keyboard.press("Tab");
        await reference.keyboard.press("Tab");
        await reference.keyboard.press("Space");
        await expect(reference.getByRole("switch")).toBeChecked();
        await page.keyboard.press("Tab");
        await expect(input).toBeFocused();
        await page.keyboard.press("Tab");
        await expect(theme).toBeFocused();
        await page.keyboard.press("Space");
        await expect(theme).toBeChecked();
        await expect(surface).not.toHaveCSS("background-color", light);
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)]),
      ).toEqual([]);
      // Both frameworks must match the same reviewed component appearance.
      const name = mode + "-" + width + ".png";
      await reference.getByRole("main").screenshot({
        path: testInfo.snapshotPath(name),
        animations: "disabled",
        caret: "hide",
      });
      await expect(surface).toHaveScreenshot(name, {
        animations: "disabled",
        caret: "hide",
        threshold: 0.2,
        maxDiffPixelRatio: 0.003,
      });
    }
    await reference.close();
    await page.keyboard.press("Tab");
    await expect(save).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(undo).toBeEnabled();
    await undo.click();
    await expect(save).toBeVisible();
    expect(
      errors,
      testInfo.project.name + " runtime or hydration errors",
    ).toEqual([]);
  });
}


for (const width of [390, 1280]) {
  for (const mode of ["light", "dark"]) {
    test("accordion keyboard (" + mode + ", " + width + "px)", async ({ page }) => {
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/accordion");
      await expect(page.getByRole("heading", { name: "Accordion keyboard fixture" })).toBeVisible();
      const theme = page.getByRole("button", { name: "Dark mode" });
      const shipping = page.getByRole("button", { name: "Shipping details" });
      const returns = page.getByRole("button", { name: "Return policy" });
      const shippingText = page.getByText("Delivery takes three working days.", { exact: true });
      const returnText = page.getByText("Returns are accepted within 30 days.", { exact: true });

      await page.keyboard.press("Tab");
      await expect(theme).toBeFocused();
      if (mode === "dark") await page.keyboard.press("Space");
      await expect(theme).toHaveAttribute("aria-pressed", String(mode === "dark"));
      await expect(page.getByRole("main")).toHaveClass(mode);
      await page.keyboard.press("Tab");
      await expect(shipping).toBeFocused();
      await expect(shipping).toHaveAttribute("aria-expanded", "false");
      await expect(returns).toHaveAttribute("aria-expanded", "false");
      await expect(shippingText).toBeHidden();
      await expect(returnText).toBeHidden();

      await page.keyboard.press("Enter");
      await expect(shipping).toHaveAttribute("aria-expanded", "true");
      const shippingRegion = page.getByRole("region", { name: "Shipping details" });
      await expect(shippingRegion).toBeVisible();
      await expect(shippingText).toBeVisible();
      const panelId = await shipping.getAttribute("aria-controls");
      expect(panelId).toBeTruthy();
      await expect(shippingRegion).toHaveAttribute("id", panelId);
      await expect(shipping).toBeFocused();

      await page.keyboard.press("Space");
      await expect(shipping).toHaveAttribute("aria-expanded", "false");
      await expect(shippingText).toBeHidden();
      await expect(shipping).toBeFocused();
      await page.keyboard.press("Space");
      await expect(shipping).toHaveAttribute("aria-expanded", "true");

      // Moving to another trigger remains possible without using a pointer.
      await page.keyboard.press("Tab");
      await expect(returns).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(returns).toHaveAttribute("aria-expanded", "true");
      await expect(shipping).toHaveAttribute("aria-expanded", "false");
      await expect(shippingText).toBeHidden();
      const returnRegion = page.getByRole("region", { name: "Return policy" });
      await expect(returnRegion).toBeVisible();
      await expect(returnText).toBeVisible();
      const returnPanelId = await returns.getAttribute("aria-controls");
      expect(returnPanelId).toBeTruthy();
      await expect(returnRegion).toHaveAttribute("id", returnPanelId);
      await page.keyboard.press("Enter");
      await expect(returns).toHaveAttribute("aria-expanded", "false");
      await expect(returnText).toBeHidden();
      await expect(returns).toBeFocused();

      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)])).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}
