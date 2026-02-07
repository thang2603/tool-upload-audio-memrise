import { chromium } from "playwright";
import fs from "fs";
import path from "path";
interface AudioType {
  text: string;
  audio: string;
}
const URL = "https://www.naturalreaders.com/online/";
export const downloadAudio = async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    storageState: "downloadAudio.json",
  });
  const page = await context.newPage();

  let currentItem: AudioType | null = null;
  let saved = false;
  const data = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../..", "data", "words.json"),
      "utf-8",
    ),
  );
  page.on("response", async (res) => {
    if (!currentItem || saved) return;
    const type = res.headers()["content-type"];
    if (!type?.startsWith("audio/")) return;
    const url = res.url();
    if (!url.includes("blob")) return;
    const buffer = await res.body();

    const outputPath = path.resolve((currentItem as AudioType).audio);
    fs.writeFileSync(outputPath, buffer);
  });

  await page.goto(URL);

  await page.waitForTimeout(1000);

  const inputDiv = page.locator("#inputDiv");
  const btnPlay = page
    .locator(".pw-read-controls")
    .locator('svg[aria-label="read button play icon [reading bar]"]');

  for (const item of data as AudioType[]) {
    currentItem = item;
    saved = false;
    await inputDiv.click();
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Backspace");
    await inputDiv.fill(item.text);
    await btnPlay.click();

    // wait for audio saved
    await page
      .waitForFunction(() => (window as any).__audioSaved, null, {
        timeout: 8000,
      })
      .catch(() => {});

    await page.waitForTimeout(2000);
  }

  await browser.close();
};

downloadAudio();
