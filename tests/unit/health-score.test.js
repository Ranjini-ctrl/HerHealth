import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('HealthScoreModule', () => {
  it('progress bar element (#health-score-bar) is present in DOM after init', () => {
    const { document } = loadPage();
    const bar = document.getElementById('health-score-bar');
    expect(bar).not.toBeNull();
  });

  it('health score value element is present', () => {
    const { document } = loadPage();
    const val = document.getElementById('health-score-value');
    expect(val).not.toBeNull();
  });

  it('health score value contains a number', () => {
    const { document } = loadPage();
    const val = document.getElementById('health-score-value');
    expect(val).not.toBeNull();
    // Value should be like "0 / 100" or "25 / 100"
    expect(val.textContent).toMatch(/\d+\s*\/\s*100/);
  });
});
