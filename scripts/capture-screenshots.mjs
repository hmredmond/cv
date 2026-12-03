// Captures a screenshot of each side project for the portfolio cards.
// Usage: npm run screenshots            (all)
//        npm run screenshots -- probly   (just one, by slug)
// Saves 1280x800 JPEGs to public/assets/images/side-projects/<slug>.jpg
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

// Keep in sync with the `slug` fields in src/content/portfolio.ts.
// These are the addresses to capture, which can differ from the public links on the cards.
const sites = [
  { slug: "your-party-invite", url: "https://yourpartyinvite.hmr0001.workers.dev/" },
  { slug: "polar-is", url: "https://polaris-next.hmr0001.workers.dev/en-us" },
  { slug: "review-radar", url: "https://review-radar.pages.dev/en" },
  { slug: "probly", url: "https://probly.hmr0001.workers.dev/" },
  { slug: "calcthemarket", url: "https://calcthemarket.pages.dev/en/" },
  { slug: "i18n-reviewer", url: "https://i18n-reviewer.pages.dev/" },
  { slug: "little-keys", url: "https://little-keys-d2a.pages.dev/" },
  { slug: "spell-stars", url: "https://spell-stars.pages.dev/" },
  { slug: "covered", url: "https://cover-the-gap.hmr0001.workers.dev/" },
];

const only = process.argv.slice(2);
const outDir = "public/assets/images/side-projects";
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || undefined });
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1,
  colorScheme: "light",
  locale: "en-GB",
  reducedMotion: "reduce",
});

let failed = 0;
for (const site of sites.filter((s) => !only.length || only.includes(s.slug))) {
  const page = await context.newPage();
  try {
    await page.goto(site.url, { waitUntil: "networkidle", timeout: 45_000 });
    await page.waitForTimeout(1500); // let fonts, charts and entrance animations settle
    const path = `${outDir}/${site.slug}.jpg`;
    await page.screenshot({ path, type: "jpeg", quality: 82 });
    console.log(`✓ ${site.slug} → ${path}`);
  } catch (err) {
    failed++;
    console.error(`✗ ${site.slug}: ${err.message.split("\n")[0]}`);
  } finally {
    await page.close();
  }
}
await browser.close();
if (failed) process.exitCode = 1;
