import { test, expect, type Page } from "@playwright/test";

const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL || "admin@example.com";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD || "local-dev-password-123";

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
  await expect(page.getByText("6+ years in Python-backed AI/ML engineering")).toBeVisible();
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
  const paths = ["/about", "/services", "/services/ai-ml-development", "/services/digital-twin-development", "/services/ai-chatbot-development", "/products/kokila", "/products/manima-one", "/industries/manufacturing", "/training/corporate", "/contact", "/get-a-quote", "/privacy-policy"];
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
  expect(robots).toContain("Disallow: /admin");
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

test("full acquisition flow: service page → requirement → admin → stage update", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "runs once");
  const unique = `E2E ${Date.now()}`;
  await page.goto("/services/ai-ml-development");
  await rejectCookies(page);
  await page.locator("#enquiry").scrollIntoViewIfNeeded();
  await page.getByLabel("Full name").fill(unique);
  await page.getByLabel("Business email").fill("e2e@example.com");
  await page.getByLabel("Business problem").fill(`We want to forecast demand for 120 products using three years of sales data (${unique}).`);
  await expect(page.getByRole("group", { name: "AI project details" })).toBeVisible(); // conditional fields for AI service
  await page.getByLabel("Data format").fill("Excel exports");
  await page.getByLabel(/I agree that Manima/).check();
  await page.getByRole("button", { name: "Discuss Your AI Project" }).click();
  await expect(page).toHaveURL(/\/thank-you\?ref=MAN-/);
  const ref = new URL(page.url()).searchParams.get("ref")!;
  await expect(page.getByText(ref)).toBeVisible();

  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(ADMIN_EMAIL);
  await page.getByLabel("Password").fill(ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
  await page.goto("/admin/leads");
  await page.getByPlaceholder(/Search name/).fill(ref);
  await page.getByPlaceholder(/Search name/).press("Enter");
  await page.getByRole("link", { name: unique }).click();
  await expect(page.getByText("Excel exports")).toBeVisible();
  await page.getByLabel("Stage").selectOption("Qualified");
  await expect(page.getByText("New → Qualified")).toBeVisible();
});
