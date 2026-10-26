import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

// Start `npm run build && npm start` before running this optional browser check.
// Uses an installed Edge browser by default; set QA_BROWSER_CHANNEL=chrome if needed.
const browser = await chromium.launch({ channel: process.env.QA_BROWSER_CHANNEL ?? "msedge", headless: true });
const context = await browser.newContext({ reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await mkdir(".qa", { recursive: true });

try {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const response = await page.goto(process.env.QA_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
  assert.equal(await page.getByRole("article").count(), 3);
  assert.equal(await page.getByRole("form", { name: "Recruiter contact form" }).count(), 1);
  assert.ok(await page.locator("article img").evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0)));
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), "Skip to main content");
  await page.evaluate(() => document.activeElement?.blur());

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const sizes = await page.evaluate(() => ({ viewport: window.innerWidth, content: document.documentElement.scrollWidth }));
    assert.ok(sizes.content <= sizes.viewport, `Horizontal overflow at ${width}px: ${JSON.stringify(sizes)}`);
    console.log(`PASS: no horizontal overflow at ${width}px`);
  }

  await page.screenshot({ path: ".qa/desktop.png", fullPage: true });
  await page.screenshot({ path: ".qa/desktop-hero.png", clip: { x: 0, y: 0, width: 1440, height: 820 } });
  const desktopAudit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  assert.deepEqual(desktopAudit.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) })), []);
  console.log("PASS: desktop WCAG A/AA automated accessibility checks");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  assert.equal(await page.getByRole("button", { name: "Close navigation" }).getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded"), "false");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("aria-label")), "Open navigation");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Contact" }).click();
  assert.equal(await page.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded"), "false");
  console.log("PASS: mobile menu toggles, closes on Escape and selection, and restores Escape focus");

  await page.getByRole("button", { name: "Let’s connect" }).click();
  assert.equal(await page.getByLabel("Name", { exact: false }).getAttribute("aria-invalid"), "true");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "name");
  assert.equal(await page.locator(".field-error").count(), 3);
  await page.getByLabel("Name", { exact: false }).fill("Jordan Lee");
  await page.getByLabel("Email", { exact: false }).fill("jordan+jobs@example.com");
  await page.getByLabel("Company", { exact: false }).fill("R&D Studio");
  await page.getByLabel("Message", { exact: false }).fill("Let’s discuss a developer role & your next project.");
  await page.getByRole("button", { name: "Let’s connect" }).click();
  assert.match(await page.getByRole("status").innerText(), /Send it from your email app/);
  assert.equal(await page.getByLabel("Message", { exact: false }).inputValue(), "Let’s discuss a developer role & your next project.");
  console.log("PASS: form reports errors, focuses invalid input, and retains text after email handoff");

  const mobileAudit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  assert.deepEqual(mobileAudit.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) })), []);
  console.log("PASS: mobile WCAG A/AA automated accessibility checks");
  await page.goto(process.env.QA_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });
  await page.screenshot({ path: ".qa/mobile.png", fullPage: true });
  await page.screenshot({ path: ".qa/mobile-hero.png", fullPage: false });
  await page.setViewportSize({ width: 640, height: 1000 });
  await page.evaluate(() => { document.documentElement.style.zoom = "2"; });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "Overflow at 200% zoom");
  console.log("PASS: layout reflows at 200% zoom");
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(process.env.QA_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      const nodes = [...document.querySelectorAll("*")].filter((node) => node instanceof HTMLElement && !node.closest('[aria-hidden="true"], [role="img"]'));
      const sizes = nodes.map((node) => parseFloat(getComputedStyle(node).fontSize));
      nodes.forEach((node, index) => { node.style.fontSize = `${sizes[index] * 2}px`; });
    });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `Horizontal overflow with 200% text at ${width}px`);
    const clipped = await page.locator("h1,h2,h3,p,.skill-item").evaluateAll((nodes) => nodes.filter((node) => node.clientWidth > 0 && node.scrollWidth > node.clientWidth + 2 && !node.closest('[aria-hidden="true"]')).map((node) => node.textContent));
    assert.deepEqual(clipped, [], `Clipped content with 200% text at ${width}px`);
    console.log(`PASS: text resized to 200% at ${width}px without clipping`);
  }
  assert.deepEqual(errors, [], "Browser runtime errors");
  console.log("PASS: no browser runtime errors; screenshots saved in .qa/");
} finally {
  await context.close();
  await browser.close();
}
