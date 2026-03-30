import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('DashboardModule', () => {
  it('water tracker (#water-count) is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('water-count')).not.toBeNull();
  });

  it('sleep input (#sleep-input) is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('sleep-input')).not.toBeNull();
  });

  it('mood shortcut link to #mood is present', () => {
    const { document } = loadPage();
    // The dashboard renders a link pointing to #mood
    const moodLink = document.querySelector('#dashboard-content a[href="#mood"]');
    expect(moodLink).not.toBeNull();
  });

  it('health score display (#dashboard-score-value) is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('dashboard-score-value')).not.toBeNull();
  });

  it('date rollover: set hh_last_date to yesterday, init, verify water resets to 0', () => {
    // Compute yesterday's ISO date
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);

    // Pre-populate localStorage with yesterday's date and a non-zero water count
    const { document } = loadPage({
      hh_last_date: yesterdayStr,
      hh_water: '5',
    });

    const waterEl = document.getElementById('water-count');
    expect(waterEl).not.toBeNull();
    expect(waterEl.textContent.trim()).toBe('0');
  });
});
