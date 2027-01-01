import { chromium, expect, test, webkit } from "@playwright/test";

test("Load Red Bus in an Edge and Flipkart in a Webkit", async () => {
  const webkitBrowser = await webkit.launch({ headless: false });

  try {
    const edge = await chromium.launch({ channel: "msedge", headless: false });

    try {
      const redBusPage = await edge.newPage();
      const flipkartPage = await webkitBrowser.newPage();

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
  } finally {
    await webkitBrowser.close();
  }
});