import { chromium } from "playwright";

async function login() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://community-courses.memrise.com/dashboard");

  console.log("👉 Login tay vào Memrise, xong thì quay lại đây");
  await page.waitForTimeout(60_000); // 60s để login

  await context.storageState({ path: "storage.json" });
  console.log("✅ Saved login session");

  await browser.close();
}

login();
