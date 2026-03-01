const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const seeds = [18, 19, 20, 21, 22, 23, 24, 25, 26, 27];
  let totalSum = 0;

  for (const seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    await page.goto(url);
    
    // Wait for the table cells to appear (dynamic content)
    await page.waitForSelector('td');

    // Extract all text from table cells, convert to numbers, and sum them
    const values = await page.$$eval('td', cells => 
      cells.map(cell => parseFloat(cell.innerText)).filter(num => !isNaN(num))
    );
    
    const pageSum = values.reduce((a, b) => a + b, 0);
    totalSum += pageSum;
    console.log(`Seed ${seed}: Sum = ${pageSum}`);
  }

  console.log(`FINAL TOTAL SUM: ${totalSum}`);
  await browser.close();
})();
