import { chromium, expect, test } from "@playwright/test";

test("Open Red Bus in Edge and Flipkart in WebKit", async ({ browser, browserName }) => {
  test.skip(browserName !== "webkit", "This assignment uses the WebKit project.");

  const edge = await chromium.launch({ channel: "msedge" });

  try {
    const redBusPage = await edge.newPage();
    const flipkartPage = await browser.newPage();

    await Promise.all([
      redBusPage.goto("https://www.redbus.in", { waitUntil: "domcontentloaded" }),
      flipkartPage.goto("https://www.flipkart.com", { waitUntil: "domcontentloaded" }),
    ]);

    const redBusTitle = await redBusPage.title();
    const redBusUrl = redBusPage.url();
    const flipkartTitle = await flipkartPage.title();
    const flipkartUrl = flipkartPage.url();

    console.log(`Red Bus title: ${redBusTitle}`);
    console.log(`Red Bus URL: ${redBusUrl}`);
    console.log(`Flipkart title: ${flipkartTitle}`);
    console.log(`Flipkart URL: ${flipkartUrl}`);

    expect(redBusTitle).not.toBe("");
    expect(new URL(redBusUrl).hostname).toMatch(/(^|\.)redbus\.in$/);
    expect(flipkartTitle).not.toBe("");
    expect(new URL(flipkartUrl).hostname).toMatch(/(^|\.)flipkart\.com$/);
  } finally {
    await edge.close();
  }
});