const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
const { readFile } = require("node:fs/promises");

async function ready(page, slug) {
  const root = page.locator(`[data-demo="${slug}"]`);
  await root.scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute("data-ready", "true");
  return root;
}
test("order comparison responds to keyboard and explicit motion preferences", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#work-prooflane .trace")).toBeVisible();
  const stage = page.locator(".trace");
  await page.getByLabel("Motion preference").selectOption("reduced");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  for (const tab of ["total", "ids"]) {
    const button = stage.locator(`[data-tab="${tab}"]`);
    await button.focus();
    await button.press("Enter");
    await expect(stage).toHaveAttribute("data-check", tab);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(stage.locator(".message")).toHaveAttribute("aria-live", "polite");
    await expect(stage.locator(".matching")).toBeVisible({visible: tab === "total"});
    await expect(stage.locator(".mismatch")).toBeVisible({visible: tab === "ids"});
  }
  await page.reload();
  await expect(page.getByLabel("Motion preference")).toHaveValue("reduced");
  await page.getByLabel("Motion preference").selectOption("full");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "full");
  await page.getByLabel("Motion preference").selectOption("system");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
});
test("appearance persists through case navigation and expanded archive is accessible in dark mode", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-mode","dark");
  await page.locator(".theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-mode","light");
  await page.getByRole("button", { name: "Switch to dark appearance" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await page.locator("#archive>summary").click();
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(scan.violations).toEqual([]);
  await page.locator('#work-sales-forecasting > a[href="/projects/sales-forecasting/"]').click();
  await expect(page.locator("h1")).toHaveText("Vehicle Price Forecasting");
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await page
    .getByRole("button", { name: "Switch to light appearance" })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Switch to dark appearance" }),
  ).toBeVisible();
});
test("section navigation follows scrolling and storage denial leaves motion controls usable", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage denied");
      },
    }),
  );
  await page.goto("/");
  await page.getByLabel("Motion preference").selectOption("full");
  await page.locator(".theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  for (const id of ["experience", "projects"]) {
    await page
      .locator(`#${id}`)
      .evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
    await expect(
      page.locator(`.desktop-nav a[href="/#${id}"]`),
    ).toHaveAttribute("aria-current", "location");
  }
  await page.getByLabel("Motion preference").selectOption("reduced");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
});
test("DriftDoctor stages preserve recorded evidence and distinguish an escalation", async ({
  page,
}) => {
  await page.goto("/projects/driftdoctor/#demo");
  const root = await ready(page, "driftdoctor");
  await root.locator('[data-choice="stg_orders_archive"]').click();
  await expect(root.locator(".decision")).toContainText("Escalate");
  await root.locator('[data-choice="stg_orders_v2"]').click();
  await expect(root.locator(".decision")).toContainText("matches");
  await root.locator('[data-step="3"]').click();
  await expect(root.locator(".demo-results")).toContainText("7 / 7");
  await expect(root.locator(".demo-results")).toContainText(
    "does not rerun dbt",
  );
  await root.locator('[data-choice="stg_orders_archive"]').click();
  await expect(root.locator(".demo-results")).toContainText(
    "No validation is run here",
  );
  await root.locator('[data-step="4"]').click();
  await expect(root.locator(".demo-results")).toContainText(
    "unresolved dependency",
  );
});
test("StockPulse period selection follows deterministic fictional provenance", async ({
  page,
}) => {
  await page.goto("/projects/stockpulse/#demo");
  const root = await ready(page, "stockpulse");
  await expect(root.locator(".demo-source-badge")).toHaveText("Fictional data");
  await expect(root.locator(".stock-change strong")).toHaveText("+12.89%");
  await expect(root.locator(".comparison-equation")).toHaveText("($28.90B − $25.60B) ÷ $25.60B ≈ +12.89%");
  await root.getByLabel("Reporting period").selectOption("0");
  await expect(root.locator(".comparison-equation")).toHaveCount(0);
  await expect(root.locator(".stock-change strong")).toHaveText(
    "Comparison unavailable",
  );
  await root.getByLabel("Reporting period").selectOption("2");
  await root.getByLabel("Financial metric").selectOption("capex");
  await expect(root.locator(".stock-change strong")).toHaveText("+19.35%");
  await expect(root.locator(".evidence-trace")).toContainText(
    "DemoCapitalExpenditure",
  );
  await expect(root.locator(".evidence-trace")).toContainText("DEMO-2026-Q2");
  await root.locator('[data-period="1"]').focus();
  await root.locator('[data-period="1"]').press("Enter");
  await expect(root.locator('[data-period="1"]')).toBeFocused();
});
test("forecasting score, fold and observation controls retain truthful target and baseline", async ({
  page,
}) => {
  await page.goto("/projects/sales-forecasting/#demo");
  const root = await ready(page, "sales-forecasting");
  await root.getByRole("button", { name: "MAE", exact: true }).click();
  await expect(root.locator(".model-winner")).toContainText("ETS");
  await root.getByLabel("Chronological fold").selectOption("1");
  await expect(root.locator(".fold-panel")).toContainText(
    "28 train / 4 holdout",
  );
  await expect(root.locator(".fold-panel")).toContainText("$13,800.00");
  await root.getByLabel("Inspect observed week").selectOption("31");
  await expect(root.locator(".week-reading")).toHaveText("2015-07-26$9,100.00");
});
test("dashboard filters, comparisons, empty state and CSV export share the same data", async ({
  page,
}) => {
  await page.goto("/projects/video-game-sales-dashboard/#demo");
  const root = await ready(page, "video-game-sales-dashboard");
  await root.getByLabel("Platform", { exact: true }).selectOption("NS");
  await expect(root.locator("[data-game-count]")).toHaveText("8 / 30");
  const downloadPromise = page.waitForEvent("download");
  await root.getByRole("button", { name: /Export filtered CSV/ }).click();
  const download = await downloadPromise,
    csv = await readFile(await download.path(), "utf8");
  expect(csv.trimEnd().split("\r\n")).toHaveLength(9);
  expect(download.suggestedFilename()).toBe("video-game-sales-filtered.csv");
  await root.getByLabel("Genre", { exact: true }).selectOption("Adventure");
  await root.getByLabel("Release year", { exact: true }).selectOption("2000");
  await expect(root.locator(".demo-empty")).toBeVisible();
  await root.getByRole("button", { name: /Reset filters/ }).click();
  await expect(root.locator("[data-game-count]")).toHaveText("30 / 30");
  await root.getByLabel("Compare platform A").selectOption("NS");
  await expect(root.locator(".platform-comparison")).toContainText(
    "8 sample games",
  );
});
test("expanded interactive controls pass accessibility after changing state", async ({
  page,
}) => {
  test.setTimeout(60000);
  for (const slug of [
    "driftdoctor",
    "stockpulse",
    "sales-forecasting",
    "video-game-sales-dashboard",
  ]) {
    await page.goto(`/projects/${slug}/#demo`);
    const root = await ready(page, slug);
    await root.locator(".demo-source>summary").click();
    const scan = await new AxeBuilder({ page })
      .include("#demo")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
  }
});
test("desktop and small-screen opening frames show the full interactive pipeline", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "One dedicated layout measurement",
  );
  for (const [width,height] of [[390,664],[390,844],[1440,844]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page
        .locator(".scope .step-controls button:last-of-type")
        .evaluate((el) => el.getBoundingClientRect().bottom + scrollY),
    ).toBeLessThanOrEqual(height);
    if (width === 390)
      for (const link of await page
        .getByRole("link", { name: "Aarya Mody — Home", exact: true })
        .all()) {
        const box = await link.boundingBox();
        expect(box.width).toBeGreaterThanOrEqual(44);
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/sales-forecasting/");
  await expect(page.locator(".steps")).toBeVisible();
  await expect(page.locator(".case-intro img")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
});

test("pipeline, palette, skills, activity and technology filters",async ({page})=>{
  await page.goto("/");
  await page.getByRole("button",{name:"Transformation"}).click();
  await expect(page.locator("#stage-2")).toContainText("PySpark");
  await page.keyboard.press("Control+k");
  const input=page.getByRole("searchbox",{name:"Search sections and projects"});
  await input.fill("skills");
  await input.press("Enter");
  await expect(page).toHaveURL(/#skills$/);
  await page.getByRole("button",{name:"Applied AI"}).click();
  await expect(page.locator(".network a.active")).toHaveText(/Prooflane/);
  await page.locator(".repos select").selectOption("DuckDB");
  await expect(page.locator(".repos a:visible")).toHaveCount(3);
  const activity=page.getByRole("slider",{name:"Portfolio commits by month"});
  await activity.press("Home");
  await expect(activity).toHaveAttribute("aria-valuetext","Jun 2025 · 10 commits");
  await activity.press("ArrowRight");
  await expect(page.locator(".month")).toContainText("Jul 2025 · 1 commit");
  await activity.press("End");
  await page.getByRole("button",{name:"Previous month"}).click();
  await expect(page.locator(".month")).toContainText("Nov 2026 · 0 commits");
  await page.getByRole("button",{name:"Next month"}).click();
  await expect(page.locator(".month")).toContainText("Dec 2026 · 8 commits");
});

test("orbit controls still work without WebGL and honor reduced motion",async ({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.addInitScript(()=>{
    Object.defineProperty(HTMLCanvasElement.prototype,"transferControlToOffscreen",{value:undefined});
    const context=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return type.startsWith('webgl') ? null : context.call(this,type,...args);
    };
  });
  await page.goto("/");
  await expect(page.locator(".node")).toHaveCount(6);
  await expect(page.locator(".still")).toBeVisible();
  await page.locator(".node").first().press("ArrowLeft");
  await expect(page.locator("#stage-5")).toContainText("Power BI");
  await page.getByRole("button",{name:"Next stage"}).click();
  await expect(page.locator("#stage-0")).toBeVisible();
  await page.getByLabel("Motion preference").selectOption("full");
  await page.locator(".scope .universe").scrollIntoViewIfNeeded();
  await expect(page.locator(".still")).toBeVisible();
  await page.getByRole("searchbox",{name:"Search repositories"}).fill("DriftDoctor");
  await expect(page.locator(".repos a:visible")).toHaveCount(1);
});

test("inspect order IDs, scrub the holdout and select a sales region",async ({page})=>{
  await page.goto("/projects/prooflane/");
  const orders=page.locator(".compare");
  await expect(orders.locator("output")).toContainText("ID mismatch");
  await orders.getByRole("button",{name:/^ord_101 .* ord_101$/}).click();
  await expect(orders.locator("output")).toContainText("IDs match");
  await page.goto("/projects/sales-forecasting/#demo");
  const forecast=await ready(page,"sales-forecasting");
  const range=forecast.locator(".week-slider");
  await expect(range).toBeVisible();
  await range.press("End");
  await expect(range).toHaveValue("31");
  await expect(page.locator(".week-reading")).toContainText("2015-07-26");
  await page.goto("/projects/video-game-sales-dashboard/#demo");
  const dashboard=await ready(page,"video-game-sales-dashboard");
  const japan=dashboard.getByRole("button",{name:"Inspect Japan"});
  // Move the offscreen marker clear of the sticky header before testing a real pointer click.
  await japan.evaluate(button=>button.scrollIntoView({block:"center",behavior:"instant"}));
  await expect(japan).toBeInViewport({ratio:0.95});
  await japan.click();
  await expect(japan).toHaveAttribute("aria-pressed","true");
  await expect(page.locator(".regional-lead")).toContainText("Japan");
});

test("follow the order through review, replay and skill connections", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", {name:"Validation", exact:true}).click();
  await expect(page.locator("#stage-3")).toContainText("ord_902");
  await expect(page.locator('[data-formation="3"]')).toBeVisible();
  await page.locator(".reset").click();
  await expect(page.locator("#stage-0")).toBeVisible();
  await page.locator(".trace-link").click();
  await page.locator(".review summary").click();
  await page.getByRole("button", {name:"Request correction"}).click();
  await expect(page.locator(".review [role=status]")).toContainText("on hold");
  await page.locator(".events button").nth(1).click();
  await expect(page.locator(".balance b").first()).toHaveText("$0");
  await page.locator(".events button").last().click();
  await expect(page.locator(".replay output")).toContainText("agree");
  await page.getByRole("button", {name:"PySpark",exact:true}).click();
  await expect(page.locator(".relationship:visible")).toContainText("ERP");
});
