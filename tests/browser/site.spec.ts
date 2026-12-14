import { test, expect } from "@playwright/test";

test("layout, assets, real content and navigation", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.url().includes("/_next/static/") && response.status() >= 400)
      errors.push(`Asset ${response.status()}`);
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Engineer theExtraordinary.",
  );
  expect(
    await page
      .locator("body")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe("rgb(7, 11, 19)");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await expect(
    page.locator('a[href="https://github.com/NineTon9/.github"]'),
  ).toHaveCount(0);
  for (const login of [
    "Ravindu200324511398",
    "achinthailusha",
    "dinuka03",
    "Dulmina03",
    "sisurunavod123-tech",
  ])
    await expect(
      page.locator(`a[href="https://github.com/${login}"]`),
    ).toHaveCount(1);
  const brokenAnchors = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute("href")!.slice(1)).filter(id => !document.getElementById(id)));
  expect(brokenAnchors).toEqual([]);
  await expect(page.locator('.about-statement > p')).toContainText('name. A shared commitment to');
  const toggle = page.getByRole("button", { name: "Open navigation" });
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  if (testInfo.project.name !== "desktop") {
    await expect(nav).toBeHidden();
    await toggle.click();
    await expect(nav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(nav).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.click();
    const menuBox = await nav.boundingBox();
    expect(menuBox).not.toBeNull();
    await page.mouse.click(10, menuBox!.y + menuBox!.height + 20);
    await expect(nav).toBeHidden();
    await toggle.click();
  }
  await nav.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeFocused();
  if (testInfo.project.name !== "desktop") await expect(nav).toBeHidden();
  for (const id of ["about", "divisions", "projects", "team", "values"]) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  expect(errors).toEqual([]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({
    path: testInfo.outputPath("layout.png"),
    fullPage: true,
  });
});

test("reduced motion and SEO launch configuration", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(
    await page
      .locator("html")
      .evaluate((el) => getComputedStyle(el).scrollBehavior),
  ).toBe("auto");
  expect(
    await page
      .locator(".ring-one")
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  const indexingEnabled = process.env.SITE_ROBOTS_INDEX !== "false";
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    indexingEnabled ? "index, follow" : "noindex, nofollow",
  );
  const robots = await request.get("/robots.txt");
  const robotsText = await robots.text();
  if (indexingEnabled) {
    expect(robotsText).toContain("Allow: /");
    expect(robotsText).not.toContain("Disallow:");
  } else {
    expect(robotsText).toContain("Disallow: /");
    expect(robotsText).not.toContain("Allow:");
  }
  expect(await robots.text()).toContain("Sitemap: https://nineton9-web.vercel.app/sitemap.xml");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("<loc>https://nineton9-web.vercel.app/</loc>");
  expect(new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!).href).toBe("https://nineton9-web.vercel.app/");
  expect(new URL((await page.locator('meta[property="og:url"]').getAttribute("content"))!).href).toBe("https://nineton9-web.vercel.app/");
  expect((await page.locator('meta[name="robots"]').getAttribute("content"))).toBe(
    indexingEnabled ? "index, follow" : "noindex, nofollow",
  );
  const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(jsonLd).toMatchObject({
    "@type": "Organization",
    name: "NineTon9",
    url: "https://nineton9-web.vercel.app",
    logo: "https://nineton9-web.vercel.app/brand/nineton9-original.jpg",
    sameAs: ["https://github.com/NineTon9"],
    slogan: "Engineer the Extraordinary.",
  });
  expect((await request.get("/")).headers()["x-robots-tag"]).toBeUndefined();
  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    const imageUrl = new URL((await page.locator(selector).getAttribute("content"))!);
    expect(imageUrl.origin).toBe("https://nineton9-web.vercel.app");
    expect(imageUrl.pathname).toBe("/opengraph-image");
    const imageResponse = await request.get(`${imageUrl.pathname}${imageUrl.search}`);
    expect(imageResponse.ok()).toBe(true);
  }
  const icon = await request.get(await page.locator('link[rel="icon"]').getAttribute("href") || "");
  expect(icon.ok()).toBe(true);
  expect(icon.headers()["content-type"]).toContain("image/jpeg");
  await expect(page.locator(".hero-emblem img")).toHaveJSProperty("naturalWidth", 460);
  const social = await request.get("/opengraph-image");
  expect(social.ok()).toBe(true);
  expect(social.headers()["content-type"]).toContain("image/png");
});
