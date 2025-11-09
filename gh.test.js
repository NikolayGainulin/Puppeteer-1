let page;

beforeEach(async () => {
  page = await browser.newPage();
}, 60000);

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/team");
  });

  test("The h1 header content", async () => {
    const firstLink = await page.$("header a");
    await firstLink.click();
    await page.waitForSelector("h1");
    const title2 = await page.title();
    expect(title2).toEqual("GitHub · Change is constant. GitHub keeps you ahead. · GitHub");
  }, 60000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 60000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual).toContain("Get started with Team");
  }, 60000);
});


describe("Additional Github page tests", () => {
 
  beforeEach(async () => {
    await page.goto("https://github.com/pricing");
  }, 60000);

  test("Проверка title", async () => {
    await page.waitForSelector("h1[class='h2-mktg']");
    const title = await page.title();    
    expect(title).toContain("Pricing · Plans for every developer · GitHub");
  }, 60000);

  test("Первый атрибут ссылки", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 60000);

  test("Страница содержит кнопку «Start free for 30 days»", async () => {
    const btnSelector = ".btn-mktg.mt-4";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual).toContain("Start free for 30 days");
  }, 60000);
});