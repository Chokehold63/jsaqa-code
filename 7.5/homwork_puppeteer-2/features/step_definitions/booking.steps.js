let browser;
let page;

const { Given, When, Then, Before, After, setDefaultTimeout } = require("@cucumber/cucumber");
setDefaultTimeout(30000);

Before(async function () {
  const puppeteer = (await import("puppeteer")).default;

  browser = await puppeteer.launch({
    headless: false,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });

  page = await browser.newPage();
});

After(async function () {
  await browser.close();
});

Given("the user opens a movie session", async function () {
  await page.goto("http://qamid.tmweb.ru/client/index.php");
  await page.click(".page-nav__day:nth-child(2)");
  await page.click('.movie:nth-of-type(2) .movie-seances__time[data-seance-start="1200"]');
  await page.waitForSelector(".buying-scheme__chair_standart");
});

When("the user selects one seat", async function () {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  await page.click(".buying-scheme__chair_standart");
});

When("the user confirms the booking", async function () {
  await Promise.all([
    page.waitForNavigation(),
    page.click(".acceptin-button"),
  ]);
});

Then("the payment page should be displayed", async function () {
  const title = await page.$eval(
    ".ticket__check-title",
    (element) => element.textContent
  );

  if (!page.url().includes("payment.php") ||
      !title.includes("Вы выбрали билеты:")) {
    throw new Error("Booking failed");
  }
});