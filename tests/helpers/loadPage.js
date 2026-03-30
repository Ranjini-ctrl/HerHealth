import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';

const __dirname = dirname(fileURLToPath(import.meta.url));
const HTML_PATH = resolve(__dirname, '../../index.html');

/**
 * Load index.html into a fresh jsdom window.
 * @param {Object} [localStorageData={}]  key/value pairs to pre-populate localStorage
 * @returns {{ window, document }}
 */
export function loadPage(localStorageData = {}) {
  const html = readFileSync(HTML_PATH, 'utf-8');

  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: 'usable',
    url: 'http://localhost/',
    beforeParse(window) {
      // Provide requestAnimationFrame so module animations don't throw
      window.requestAnimationFrame = (cb) => setTimeout(cb, 0);

      // Seed localStorage before scripts run
      for (const [k, v] of Object.entries(localStorageData)) {
        window.localStorage.setItem(k, v);
      }
    },
  });

  // Trigger DOMContentLoaded (jsdom fires it automatically when runScripts is on,
  // but we need to wait for the synchronous script block to finish first).
  // The scripts are synchronous IIFEs, so by the time JSDOM constructor returns
  // the globals are defined; we just need to fire DOMContentLoaded manually
  // if it hasn't fired yet.
  const { window } = dom;

  // Fire DOMContentLoaded so App.init() runs
  const event = window.document.createEvent('Event');
  event.initEvent('DOMContentLoaded', true, true);
  window.document.dispatchEvent(event);

  return { window, document: window.document };
}
