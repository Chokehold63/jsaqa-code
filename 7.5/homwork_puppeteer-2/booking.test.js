let browser;
let page;

beforeAll(async () => {
    const puppeteer = (await import("puppeteer")).default;

    browser = await puppeteer.launch({
        headless: false,
        executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    });
});
beforeEach(async () => {
  page = await browser.newPage();
  await page.goto("http://qamid.tmweb.ru/client/index.php");
  await page.click(".page-nav__day:nth-child(2)");
  await page.click('.movie:nth-of-type(2) .movie-seances__time[data-seance-start="1200"]');
}, 15000);
afterEach(async() => {
  await page.close();
});
afterAll(async () => {
  await browser.close();
}, 15000);

async function bookTickets() {
  await Promise.all([
    page.waitForNavigation(),
    page.click(".acceptin-button"),
  ]);
}

test("Successful booking of one ticket", async () => {
    await page.waitForSelector(".buying-scheme__chair_standart");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await page.click(".buying-scheme__chair_standart");
    await bookTickets();

expect(page.url()).toContain("payment.php");

const title = await page.$eval(
  ".ticket__check-title",
  (element) => element.textContent
);

expect(title).toContain("Вы выбрали билеты:");

}, 30000);

test("Successful booking of two tickets", async () => {
    await page.waitForSelector(".buying-scheme__chair_standart");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const chairs = await page.$$(".buying-scheme__chair_standart");
    await chairs[0].click();
    await chairs[1].click();
    
    const selectedCount = await page.$$eval(
        ".buying-scheme__row .buying-scheme__chair_selected",
        (chairs) => chairs.length
    );

expect(selectedCount).toBe(2);
    await bookTickets();

expect(page.url()).toContain("payment.php");

const title = await page.$eval(
  ".ticket__check-title",
  (element) => element.textContent
);

expect(title).toContain("Вы выбрали билеты:");

}, 30000);

test("Booking without seat", async () => {
  await page.waitForSelector(".acceptin-button");

  const isDisabled = await page.$eval(
    ".acceptin-button",
    (button) => button.disabled
  );

  expect(isDisabled).toBe(true);
}, 30000);