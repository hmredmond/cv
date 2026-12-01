import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { roles } from "../src/content/cv";
import { featured } from "../src/content/portfolio";

const pages = [
  { name: "CV", path: "./" },
  { name: "portfolio", path: "projects/" },
  { name: "404", path: "does-not-exist/" },
];

test.describe("content", () => {
  test("shows the current role first", async ({ page }) => {
    await page.goto("./");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hannah Redmond");
    const first = page.getByRole("heading", { level: 3 }).first();
    await expect(first).toContainText(`${roles[0].role} · ${roles[0].company}`);
    await expect(page.getByText("Present", { exact: true })).toBeVisible();
  });

  test("lists every role in the content file", async ({ page }) => {
    await page.goto("./");
    for (const r of roles) {
      await expect(page.getByRole("heading", { level: 3, name: new RegExp(r.company) })).toBeVisible();
    }
  });

  test("PDF download is available", async ({ page, request }) => {
    await page.goto("./");
    const href = await page.getByRole("link", { name: /download pdf/i }).getAttribute("href");
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
  });

  test("portfolio shows featured work, side projects and earlier work", async ({ page }) => {
    await page.goto("projects/");
    for (const p of featured) {
      await expect(page.getByRole("heading", { level: 3, name: p.title })).toBeVisible();
    }
    for (const name of ["Featured work", "Side projects", "Home lab", "Earlier work"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
  });

  test("portfolio jump links go to their sections", async ({ page }) => {
    await page.goto("projects/");
    await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Side projects" }).click();
    await expect(page).toHaveURL(/#side-projects$/);
    await expect(page.getByRole("heading", { level: 2, name: "Side projects" })).toBeInViewport();
  });

  test("portfolio images all load", async ({ page }) => {
    await page.goto("projects/");
    const imgs = page.locator("main img");
    await expect(imgs.first()).toBeVisible();
    for (const img of await imgs.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), {
          message: await img.getAttribute("src") ?? "image",
        })
        .toBe(true);
    }
  });
});

test.describe("accessibility", () => {
  for (const scheme of ["light", "dark"] as const) {
    for (const p of pages) {
      test(`${p.name} has no axe violations (${scheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(p.path);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"])
          .analyze();
        expect(results.violations).toEqual([]);
      });
    }
  }

  test("skip link moves focus to the main content", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard test");
    await page.goto("./");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("fits a 320px screen without horizontal scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    for (const p of pages) {
      await page.goto(p.path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, p.name).toBeLessThanOrEqual(0);
    }
  });
});

test.describe("theme", () => {
  test("defaults to system and follows the OS", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("./");
    await expect(page.getByRole("radio", { name: "System" })).toHaveAttribute("aria-checked", "true");
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("remembers a chosen theme across pages", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("./");
    await page.getByRole("radio", { name: "Dark" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByRole("link", { name: "Portfolio" }).click();
    await expect(page).toHaveURL(/projects/);
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("arrow keys move between theme options", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard test");
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("./");
    await page.getByRole("radio", { name: "System" }).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("radio", { name: "Dark" })).toBeFocused();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});

test.describe("print", () => {
  test("prints to no more than two A4 pages", async ({ page, browserName, isMobile }) => {
    test.skip(browserName !== "chromium" || isMobile, "PDF output is Chromium desktop only");
    await page.goto("./");
    await page.emulateMedia({ media: "print" });
    const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true });
    const pageCount = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    expect(pageCount).toBeGreaterThan(0);
    expect(pageCount).toBeLessThanOrEqual(2);
  });
});

test.describe("SEO", () => {
  test("has title, description, canonical and structured data", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle(/Hannah Redmond/);
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(desc!.length).toBeGreaterThanOrEqual(120);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hmredmond.github.io/cv/");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(ld.mainEntity.worksFor.name).toBe(roles[0].company);
  });

  test("serves sitemap and robots", async ({ request }) => {
    expect((await request.get("sitemap.xml")).status()).toBe(200);
    expect((await request.get("robots.txt")).status()).toBe(200);
  });
});
