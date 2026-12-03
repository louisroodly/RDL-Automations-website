// Usage: node screenshot.mjs <url> [label] [--width=1440] [--mobile] [--wait=ms] [--viewport] [--scroll=y] [--click=#selector]
// Saves full-page PNGs to ./temporary screenshots/screenshot-N[-label].png (never overwrites)
import puppeteer from 'puppeteer';
import { mkdir, readdir } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'temporary screenshots');
const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [url = 'http://localhost:3000', label] = args.filter(a => !a.startsWith('--'));
if (url.startsWith('file:')) { console.error('Screenshot from localhost, not file://'); process.exit(1); }

const width = flags.mobile ? 390 : Number(flags.width) || 1440;
await mkdir(OUT, { recursive: true });
const nums = (await readdir(OUT)).map(f => /^screenshot-(\d+)/.exec(f)?.[1]).filter(Boolean).map(Number);
const n = (nums.length ? Math.max(...nums) : 0) + 1;
const file = path.join(OUT, `screenshot-${n}${label ? `-${label}` : ''}.png`);

// Fall back to any Chrome already in the Puppeteer cache if the exact bundled version isn't installed
function cachedChrome() {
  const dir = path.join(os.homedir(), '.cache', 'puppeteer', 'chrome');
  if (!existsSync(dir)) return undefined;
  for (const v of readdirSync(dir).sort().reverse()) {
    const exe = path.join(dir, v, 'chrome-win64', 'chrome.exe');
    if (existsSync(exe)) return exe;
  }
}
let browser;
try { browser = await puppeteer.launch({ headless: true }); }
catch { browser = await puppeteer.launch({ headless: true, executablePath: cachedChrome() }); }
const page = await browser.newPage();
await page.setViewport({ width, height: flags.mobile ? 844 : 900, deviceScaleFactor: 1, isMobile: !!flags.mobile });
page.on('pageerror', e => console.error('PAGE ERROR:', e.message));
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
// Scroll through to trigger lazy/in-view content, then back to top
await page.evaluate(async () => {
  document.documentElement.style.scrollBehavior = 'auto'; // instant scrolling so captures are deterministic
  for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 250)); }
  window.scrollTo(0, 0);
});
await new Promise(r => setTimeout(r, Number(flags.wait) || 500));
// --scroll=800 : scroll to a y position before capture (viewport shots)
if (flags.scroll) { await page.evaluate(y => window.scrollTo(0, y), Number(flags.scroll)); await new Promise(r => setTimeout(r, 900)); }
// --click=#selector : click something (e.g. a menu button) before capture
if (flags.click) { await page.click(flags.click); await new Promise(r => setTimeout(r, 1200)); }
// --viewport : capture only the visible screen instead of the full page
await page.screenshot({ path: file, fullPage: !flags.viewport });
await Promise.race([browser.close(), new Promise(r => setTimeout(r, 3000))]);
console.log(file);
process.exit(0);
