// Regenerates the downloadable CV from the built site's print styles.
// Usage: npm run build && npm run pdf   (serves out/ itself)
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const port = 3101;
const server = spawn(process.execPath, ["scripts/serve.mjs"], { env: { ...process.env, PORT: String(port) } });
await new Promise((r) => server.stdout.once("data", r));
try {
  const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || undefined });
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}/cv/`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: "public/assets/files/hannah_redmond_fed_cv.pdf",
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log("Wrote public/assets/files/hannah_redmond_fed_cv.pdf");
} finally {
  server.kill();
}
