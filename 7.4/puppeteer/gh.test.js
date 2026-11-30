let page;

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
  await page.goto("https://github.com/team");
  });
  test("The h1 header content'", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toContain('GitHub');
  }, 6000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", link => link.getAttribute('href') );
    expect(actual).toEqual("#start-of-content");
  }, 6000);

  test("The page contains Sign in button", async () => {
    const btnSelector = 'a[data-analytics-event*="sign_up_for_free"]';
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, link => link.textContent);
    expect(actual).toContain("Sign up for free")
  }, 6000);  
});

test("The GitHub profile page title", async () => {
  await page.goto("https://github.com/Chokehold63");
  const title = await page.title();
  expect(title).toContain("Chokehold63");
}, 6000);

test("The GitHub repository title", async () => {
  await page.goto("https://github.com/Chokehold63/jsaqa-code");
  const title = await page.title();
  expect(title).toContain("jsaqa-code");
}, 6000);

test("The GitHub repository 2 title", async () => {
  await page.goto("https://github.com/Chokehold63/home_work_7.2");
  const title = await page.title();
  expect(title).toContain("home_work_7.2");
}, 6000);
