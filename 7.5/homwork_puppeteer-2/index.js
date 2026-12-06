const puppeteer = require("puppeteer");

async function main() {
  const browser = await puppeteer.launch({
    headless: false,
    executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  });

  const page = await browser.newPage();

  await page.goto("http://qamid.tmweb.ru/client/index.php");

  await browser.close();
}

main();