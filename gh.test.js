let page;

beforeEach(async () => {
  page = await browser.newPage();
  await page.setDefaultTimeout(30000); // Таймаут по умолчанию для всех операций
}, 30000);

afterEach(async () => {
  await page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/team", { waitUntil: 'domcontentloaded', timeout: 30000 });
  }, 30000);

  test("The h1 header content", async () => {
    const firstLink = await page.$("header a");
    await firstLink.click();
    await page.waitForSelector("h1", { timeout: 10000 });
    const title2 = await page.title();
    expect(title2).toEqual("GitHub · Change is constant. GitHub keeps you ahead. · GitHub");
  }, 30000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"), { timeout: 10000 });
    expect(actual).toEqual("#start-of-content");
  }, 30000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
      timeout: 10000
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent, { timeout: 10000 });
    expect(actual).toContain("Get started with Team");
  }, 30000);
});

describe("Additional Github page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/pricing", { waitUntil: 'domcontentloaded', timeout: 30000 });
  }, 30000);

  test("Проверка title", async () => {
    await page.waitForSelector("h1[class='h2-mktg']", { timeout: 10000 });
    const title = await page.title();    
    expect(title).toContain("Pricing · Plans for every developer · GitHub");
  }, 30000);

  test("Первый атрибут ссылки", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"), { timeout: 10000 });
    expect(actual).toEqual("#start-of-content");
  }, 30000);

  test("Страница содержит кнопку «Start free for 30 days»", async () => {
    const btnSelector = ".btn-mktg.mt-4";
    await page.waitForSelector(btnSelector, {
      visible: true,
      timeout: 10000
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent, { timeout: 10000 });
    expect(actual).toContain("Start free for 30 days");
  }, 30000);
});