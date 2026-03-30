import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';

const __dirname = dirname(fileURLToPath(import.meta.url));
const HTML_PATH = resolve(__dirname, '../../index.html');

/**
 * Load page with Notification mocked before scripts run.
 */
function loadPageWithNotification(permission, localStorageData = {}) {
  const html = readFileSync(HTML_PATH, 'utf-8');
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: 'usable',
    url: 'http://localhost/',
    beforeParse(win) {
      win.requestAnimationFrame = (cb) => setTimeout(cb, 0);
      win.Notification = {
        permission,
        requestPermission: () => Promise.resolve(permission),
      };
      for (const [k, v] of Object.entries(localStorageData)) {
        win.localStorage.setItem(k, v);
      }
    },
  });
  const { window } = dom;
  const event = window.document.createEvent('Event');
  event.initEvent('DOMContentLoaded', true, true);
  window.document.dispatchEvent(event);
  return { window, document: window.document };
}

describe('ReminderModule', () => {
  it('all four category time inputs are present in the UI', () => {
    const { document } = loadPage();
    for (const cat of ['water', 'exercise', 'medicine', 'sleep']) {
      const el = document.getElementById(`reminder-time-${cat}`);
      expect(el, `#reminder-time-${cat} should exist`).not.toBeNull();
      expect(el.type).toBe('time');
    }
  });

  it('all four toggle buttons are present in the UI', () => {
    const { document } = loadPage();
    for (const cat of ['water', 'exercise', 'medicine', 'sleep']) {
      const btn = document.getElementById(`reminder-toggle-${cat}`);
      expect(btn, `#reminder-toggle-${cat} should exist`).not.toBeNull();
    }
  });

  it('dispatch() shows in-app fallback banner when Notification permission is denied', () => {
    const { window, document } = loadPageWithNotification('denied');

    // Notification is denied — dispatch should fall back to in-app banner
    window.ReminderModule.dispatch('water');

    const banner = document.getElementById('in-app-banner');
    expect(banner).not.toBeNull();
    expect(banner.classList.contains('visible')).toBe(true);
  });

  it('poll() dispatches when current time matches an enabled reminder', () => {
    // Get current HH:MM so the reminder fires on poll()
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const currentTime = `${hh}:${mm}`;

    const configs = [
      { category: 'water',    time: currentTime, enabled: true,  sound: false },
      { category: 'exercise', time: '08:00',     enabled: false, sound: false },
      { category: 'medicine', time: '08:00',     enabled: false, sound: false },
      { category: 'sleep',    time: '08:00',     enabled: false, sound: false },
    ];

    // Load with Notification denied so dispatch falls back to in-app banner
    const { window, document } = loadPageWithNotification('denied', {
      hh_reminders: JSON.stringify(configs),
    });

    window.ReminderModule.poll();

    const banner = document.getElementById('in-app-banner');
    expect(banner).not.toBeNull();
    expect(banner.classList.contains('visible')).toBe(true);
  });
});
