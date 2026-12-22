import { test, expect, type Page } from "@playwright/test";

async function rejectCookies(page: Page) {
  const btn = page.getByRole("button", { name: "Reject Optional" }).first();
  if (await btn.isVisible().catch(() => false)) await btn.click();
}

test("homepage shows brand, hero, founders and no excluded content", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Manima AI-Tech Solutions/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Engineering Technology");
  await expect(page.getByRole("heading", { name: "Sai Naveen" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Srikanth" })).toBeVisible();
  await expect(page.getByText("Leads Python, AI and automation")).toBeVisible();
  const html = await page.content();
  expect(html.toLowerCase()).not.toContain("pnx");
});

test("cookie consent: optional tracking blocked until accepted, then withdrawable", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: "Cookies on this website" })).toBeVisible();
  await page.getByRole("button", { name: "Reject Optional" }).first().click();
  let cookie = (await context.cookies()).find((c) => c.name === "manima_consent");
  expect(JSON.parse(decodeURIComponent(cookie!.value)).categories.analytics).toBe(false);
  expect(await page.locator("script[src*='googletagmanager']").count()).toBe(0);
  await page.goto("/cookie-preferences");
  await page.getByRole("button", { name: "Cookie settings" }).last().click();
  await page.getByLabel(/Analytics/).check();
  await page.getByRole("button", { name: "Save Preferences" }).click();
  cookie = (await context.cookies()).find((c) => c.name === "manima_consent");
  expect(JSON.parse(decodeURIComponent(cookie!.value)).categories.analytics).toBe(true);
});

test("all main pages respond and have unique titles and canonicals", async ({ page }) => {
  const paths = ["/about", "/services", "/services/ai-ml-development", "/services/digital-twin-development", "/services/ai-chatbot-development", "/products/kokila", "/products/manima-one", "/products/aakshara", "/industries/manufacturing", "/training/corporate", "/contact", "/get-a-quote", "/privacy-policy"];
  const titles = new Set<string>();
  for (const p of paths) {
    const res = await page.goto(p);
    expect(res?.status(), p).toBe(200);
    const t = await page.title();
    expect(titles.has(t), `duplicate title ${t}`).toBe(false);
    titles.add(t);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${p}$`));
    expect(await page.locator("h1").count()).toBe(1);
  }
  const missing = await page.goto("/this-does-not-exist");
  expect(missing?.status()).toBe(404);
});

test("sitemap and robots", async ({ request }) => {
  const sm = await request.get("/sitemap.xml");
  expect(sm.ok()).toBeTruthy();
  const body = await sm.text();
  expect(body).toContain("/services/digital-twin-development");
  expect(body).not.toContain("/admin");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /thank-you");
  const redirect = await request.get("/quote", { maxRedirects: 0 });
  expect([301, 308]).toContain(redirect.status());
});

test("quick enquiry validates on the client", async ({ page }) => {
  await page.goto("/contact");
  await rejectCookies(page);
  await page.getByRole("button", { name: "Send Enquiry" }).click();
  await expect(page.getByText("Full name is required.").or(page.getByText("Name is required."))).toBeVisible();
  await expect(page.getByText("Please confirm we may contact you about this enquiry.")).toBeVisible();
});

test("enquiry is sent to the form service with readable fields, then thank-you", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "runs once");
  // Never hit the real Web3Forms inbox from tests: intercept and inspect the request.
  let sent: Record<string, string> | null = null;
  await page.route("https://api.web3forms.com/submit", async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
  });
  await page.goto("/services/ai-ml-development");
  await rejectCookies(page);
  await page.locator("#enquiry").scrollIntoViewIfNeeded();
  await page.getByLabel("Full name").fill("E2E Tester");
  await page.getByLabel("Business email").fill("e2e@example.com");
  await page.getByLabel("Business problem").fill("We want to forecast demand for 120 products using three years of sales data.");
  await expect(page.getByRole("group", { name: "AI project details" })).toBeVisible(); // conditional fields for AI service
  await page.getByLabel("Data format").fill("Excel exports");
  await page.getByLabel(/I agree that Manima/).check();
  await page.getByRole("button", { name: "Discuss Your AI Project" }).click();
  await expect(page).toHaveURL(/\/thank-you$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Thank you");
  expect(sent).not.toBeNull();
  const body = sent as unknown as Record<string, string>;
  expect(body.email).toBe("e2e@example.com");
  expect(body["Data format"]).toBe("Excel exports");
  expect(body["Agreed to be contacted"]).toBe("Yes");
  expect(body.botcheck).toBe("");
  expect(body.subject).toContain("AI project enquiry from E2E Tester");
});

test("query string pre-fills the demo form", async ({ page }) => {
  await page.goto("/request-demo?product=Kokila%20AI");
  await rejectCookies(page);
  await expect(page.getByLabel("Product")).toHaveValue("Kokila AI");
});

test("quick contact: WhatsApp, call and email on every page, out of the way of the cookie banner", async ({ page }, info) => {
  await page.goto("/services");
  const bar = page.getByRole("navigation", { name: "Quick contact" }).filter({ visible: true });
  // While the cookie banner is open, the quick-contact bar steps aside.
  await expect(page.getByRole("dialog", { name: "Cookies on this website" })).toBeVisible();
  await expect(bar).toHaveCount(0);
  await rejectCookies(page);
  await expect(bar).toHaveCount(1);
  await expect(bar.locator('a[href="https://wa.me/919391267369"]')).toBeVisible();
  await expect(bar.locator('a[href="tel:+919391267369"]')).toBeVisible();
  await expect(bar.locator('a[href="mailto:business@manima.co.in"]')).toBeVisible();
  if (info.project.name === "mobile") {
    // The bar must not cover the end of the page.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const footerBottom = await page.locator("footer").evaluate((f) => f.getBoundingClientRect().bottom);
    const barTop = await bar.evaluate((b) => b.getBoundingClientRect().top);
    expect(footerBottom).toBeLessThanOrEqual(barTop + 1);
  }
});

test("testimonials stay hidden until real quotes are approved", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "What our clients say" })).toHaveCount(0);
});

test("scroll reveal never hides content for reduced-motion visitors", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
  await ctx.close();
});

test("no page is wider than a small phone screen", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  for (const p of ["/", "/services/ai-agents", "/services/digital-twin-development", "/industries/government-public-sector", "/products/kokila", "/about", "/contact", "/get-a-quote"]) {
    await page.goto(p);
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(w, p).toBeLessThanOrEqual(360);
  }
  await ctx.close();
});

test("at-a-glance counters render the true figures in the HTML", async ({ request }) => {
  const html = await (await request.get("/")).text();
  for (const n of ["17", "5", "10", "2"]) expect(html).toContain(`data-count="${n}"`);
});

test("animated headings keep their full text for search engines and screen readers", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Engineering Technology. Solving Business Problems.");
  await expect(page.getByRole("heading", { name: "Bridging the Physical and Digital Worlds" })).toBeVisible();
  // No stray markup characters from the highlight syntax
  expect(await page.locator("h1, h2").allTextContents()).not.toContainEqual(expect.stringContaining("*"));
});

test("chat and product mockups are labelled, and complete for reduced-motion visitors", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const chat = page.locator("figure", { hasText: "Kokila · Website assistant" });
  await chat.scrollIntoViewIfNeeded();
  await expect(chat.getByText("Scripted demonstration")).toBeVisible();
  await expect(chat.locator('[data-state="hidden"]')).toHaveCount(0);
  await expect(chat.getByText("A demo, please.")).toBeVisible();
  const drop = page.locator(".drop-word > span").first();
  expect(await drop.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  await expect(page.getByText("Illustrative screen with sample data").first()).toBeVisible();
  await ctx.close();
});

test("chat mockup plays its conversation when scrolled into view", async ({ page }) => {
  await page.goto("/");
  const chat = page.locator("figure", { hasText: "Kokila · Website assistant" });
  await chat.scrollIntoViewIfNeeded();
  await expect(chat.locator('[data-state="hidden"]')).toHaveCount(0, { timeout: 15000 });
  await expect(chat.getByRole("button", { name: "Replay" })).toBeVisible();
});

test("favicon.ico is served at the site root and linked in the head", async ({ page, request }) => {
  const res = await request.get("/favicon.ico");
  expect(res.status()).toBe(200);
  expect((await res.body()).subarray(0, 4).toString("hex")).toBe("00000100");
  await page.goto("/");
  await expect(page.locator('link[rel="icon"][href="/favicon.ico"]')).toHaveCount(1);
});
