# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\marketing-screenshots\marketing-pages.test.ts >> capture marketing site pages screenshots
- Location: tests\marketing-screenshots\marketing-pages.test.ts:20:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:1443/
Call log:
  - navigating to "http://localhost:1443/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: localhost
      - text: refused to connect.
    - generic [ref=e10]:
      - paragraph [ref=e11]: "Try:"
      - list [ref=e12]:
        - listitem [ref=e13]: Checking the connection
        - listitem [ref=e14]:
          - link "Checking the proxy and the firewall" [ref=e15] [cursor=pointer]:
            - /url: "#buttons"
    - generic [ref=e16]: ERR_CONNECTION_REFUSED
  - generic [ref=e17]:
    - button "Reload" [ref=e19] [cursor=pointer]
    - button "Details" [ref=e20] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  |
  3  | const BASE_URL = 'http://localhost:1443';
  4  |
  5  | // All marketing site pages and their routes
  6  | const PAGE_URLS = [
  7  |   { name: 'Home', url: '/' },
  8  |   { name: 'About', url: '/about' },
  9  |   { name: 'What We Do', url: '/what-we-do' },
  10 |   { name: 'Insights', url: '/insights' },
  11 |   { name: 'FAQ', url: '/faq' },
  12 |   { name: 'Contact', url: '/contact' },
  13 |   { name: 'Privacy', url: '/privacy' },
  14 |   { name: 'Terms', url: '/terms' },
  15 |   { name: 'HAOMTGV', url: '/haomtgv' },
  16 |   { name: 'Pharos', url: '/pharos' },
  17 |   { name: 'AI Assessment', url: '/ai-assessment' },
  18 | ];
  19 |
  20 | test('capture marketing site pages screenshots', async ({ page }) => {
  21 |   // Set default viewport
  22 |   await page.setViewportSize({ width: 1920, height: 1080 });
  23 |
  24 |   for (const { name, url } of PAGE_URLS) {
  25 |     console.log(`Navigating to ${name}...`);
> 26 |     await page.goto(BASE_URL + url, { waitUntil: 'load', timeout: 180000 });
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:1443/
  27 |
  28 |     // Wait for any async content to settle
  29 |     await page.waitForTimeout(1000);
  30 |
  31 |     // Take screenshot of the full page
  32 |     const screenshotPath = `tests/marketing-screenshots/${name.toLowerCase().replace(/\s+/g, '-')}.png`;
  33 |     await page.screenshot({
  34 |       path: screenshotPath,
  35 |       timeout: 120000,
  36 |     });
  37 |
  38 |     console.log(`Saved screenshot: ${screenshotPath}`);
  39 |   }
  40 | });
```
