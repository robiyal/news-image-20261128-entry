import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('/home/hatch/workspace/playwright-automation/node_modules/playwright');

const here = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(here, 'broadsheet.html');
const outPath = join(here, 'entry.png');
const SIDE = 1024;

const browser = await chromium.launch({
  executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
  args: ['--no-sandbox', '--force-device-scale-factor=1'],
});
const page = await browser.newPage({ viewport: { width: SIDE, height: SIDE } });
await page.goto('file://' + htmlPath, { waitUntil: 'load' });
await page.waitForTimeout(400);
const dims = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]);
if (dims[0] > SIDE || dims[1] > SIDE) {
  throw new Error(`Halaman meluap dari kanvas ${SIDE}x${SIDE}: ${dims[0]}x${dims[1]}`);
}
await page.screenshot({ path: outPath });
await browser.close();
console.log('Ditulis: ' + outPath);
