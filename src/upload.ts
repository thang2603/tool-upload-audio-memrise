import { chromium } from "playwright";
import fs from "fs";
import path from "path";

// const URL = "https://community-courses.memrise.com/dashboard";
const URL =
  "https://community-courses.memrise.com/course/6715268/toeic-600/edit/#l_16254270a";
export async function uploadAudios() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    storageState: "storage.json",
  });
  const page = await context.newPage();
  await page.goto(URL);

  const data = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "data", "words.json"), "utf-8"),
  );
  console.log("👉 Total words to upload:", data);
  for (const item of data) {
    const row = page.locator("tr.thing", {
      has: page.locator(`td[data-key="1"]`, {
        hasText: item.text,
      }),
    });
    console.log(row);

    await row.scrollIntoViewIfNeeded();
    await row
      .locator('input[type="file"]')
      .setInputFiles(path.resolve(item.audio));
    await page.waitForResponse(
      (res) => res.url().includes("upload") && res.status() === 200,
    );
  }

  await page.waitForTimeout(20000);
  await browser.close();
}

uploadAudios();
