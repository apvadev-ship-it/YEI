const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  await page.evaluateOnNewDocument(() => {
    const originalFetch = window.fetch;
    Object.defineProperty(window, 'fetch', {
      get: () => originalFetch,
      configurable: false
    });
  });

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => {
    console.log('PAGE ERROR MSG:', err.message);
    console.log('PAGE ERROR STACK:', err.stack);
  });
  
  // Also catch unhandled rejections
  page.evaluateOnNewDocument(() => {
    window.addEventListener('unhandledrejection', event => {
      console.log('Unhandled Rejection:', event.reason);
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  await new Promise(r => setTimeout(r, 2000));
  await browser.close();
})();
