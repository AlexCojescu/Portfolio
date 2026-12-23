import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = ["/", "/about", "/projects", "/qualifications", "/contact"];

test.describe("Accessibility (WCAG 2.1 AA) & Responsive Breakpoints", () => {
  for (const route of ROUTES) {
    test(`${route} has zero serious/critical axe violations on desktop and mobile`, async ({
      page,
    }) => {
      for (const viewport of [
        { width: 1280, height: 800 },
        { width: 390, height: 844 },
      ]) {
        await page.setViewportSize(viewport);
        await page.goto(route, { waitUntil: "networkidle" });

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        const severe = results.violations.filter(
          (v) => v.impact === "critical" || v.impact === "serious"
        );
        expect(
          severe,
          `${route} (${viewport.width}px) axe violations: ${JSON.stringify(
            severe.map((v) => ({
              id: v.id,
              impact: v.impact,
              help: v.help,
              nodes: v.nodes.map((n) => n.html),
            })),
            null,
            2
          )}`
        ).toEqual([]);

        // Verify zero horizontal overflow
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(
          overflow,
          `${route} overflows horizontally at ${viewport.width}px`
        ).toBe(false);
      }
    });
  }
});

test.describe("Pages, CTA, Navigation, Keyboard, and Reduced Motion", () => {
  test("home navigation reaches /contact cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/", { waitUntil: "networkidle" });

    const contactLink = page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: /contact me/i });
    await expect(contactLink).toBeVisible();
    await contactLink.click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("custom 404 page returns HTTP 404 and navigation links", async ({
    page,
  }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: /page not found/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /back to home/i })
    ).toBeVisible();
  });

  test("projects opens interactive morphing modal and closes with Escape", async ({
    page,
  }) => {
    await page.goto("/projects", { waitUntil: "networkidle" });

    const firstCard = page.getByRole("button", { name: /MIPS-32 Assembly/i });
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.focus();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("respects prefers-reduced-motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });

    const shineAnim = await page.evaluate(() => {
      const el = document.querySelector(".shine-border");
      return el ? getComputedStyle(el).animationName : "none";
    });
    expect(shineAnim).toBe("none");
  });

  test("contact form supports topics, handles 503 failure gracefully, and exposes direct email fallback", async ({
    page,
  }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ error: "Service unavailable" }),
      });
    });

    await page.goto("/contact", { waitUntil: "networkidle" });
    await expect(
      page.locator('a[href="mailto:alexandru@techliberate.com"]').first()
    ).toBeVisible();

    await page.getByRole("button", { name: "AI & ML" }).click();
    await expect(
      page.getByRole("button", { name: "AI & ML" })
    ).toHaveAttribute("aria-pressed", "true");

    await page.getByLabel("First Name").fill("Alex");
    await page.getByLabel("Last Name").fill("Visitor");
    await page.getByLabel("Email").fill("visitor@example.com");
    await page.getByLabel("Message").fill("Testing 503 fallback behavior.");
    await page.getByRole("button", { name: /send message/i }).click();

    await expect(
      page.locator('[role="status"]').filter({ hasText: /temporarily unavailable/i })
    ).toBeVisible();
  });
});
