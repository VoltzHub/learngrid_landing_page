import { chromium } from 'playwright';
import path from 'path';
import { pathToFileURL } from 'url';

const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/chromium' });
const page = await browser.newPage({ viewport: { width: 1440, height: 2200 }, deviceScaleFactor: 1 });
const fileUrl = pathToFileURL(path.resolve('/mnt/data/learngrid_landing_page/index.html')).href;
await page.goto(fileUrl);
await page.screenshot({ path: '/mnt/data/learngrid_landing_page/preview-desktop.png', fullPage: true });
await page.setViewportSize({ width: 430, height: 2400 });
await page.goto(fileUrl);
await page.screenshot({ path: '/mnt/data/learngrid_landing_page/preview-mobile.png', fullPage: true });
await browser.close();
