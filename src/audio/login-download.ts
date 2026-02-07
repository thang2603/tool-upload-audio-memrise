import { chromium } from "playwright";
interface DownloadAudioParams {
  text: string;
  lang: string;
}

const URL = "https://www.naturalreaders.com/online/";
export const loginDownloadAudio = async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(URL);
  await page.waitForTimeout(60_000); // 60s để login
  await context.storageState({ path: "downloadAudio.json" });
  console.log("✅ Saved page download session");

  await browser.close();
};
