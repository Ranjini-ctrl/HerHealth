import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('PeriodTrackerModule', () => {
  it('date picker input (#period-last-date) is present', () => {
    const { document } = loadPage();
    const el = document.getElementById('period-last-date');
    expect(el).not.toBeNull();
    expect(el.type).toBe('date');
  });

  it('cycle length input (#period-cycle-length) is present with min=20 max=45', () => {
    const { document } = loadPage();
    const el = document.getElementById('period-cycle-length');
    expect(el).not.toBeNull();
    expect(el.getAttribute('min')).toBe('20');
    expect(el.getAttribute('max')).toBe('45');
  });

  it('submit button (#period-submit) is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('period-submit')).not.toBeNull();
  });

  it('error element (#period-error) is present', () => {
    const { document } = loadPage();
    const el = document.getElementById('period-error');
    expect(el).not.toBeNull();
    expect(el.classList.contains('error-msg')).toBe(true);
  });

  it('prediction element (#period-prediction) is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('period-prediction')).not.toBeNull();
  });

  it('restores saved period data from localStorage on load', () => {
    const saved = JSON.stringify({ lastDate: '2025-01-01', cycleLength: 28 });
    const { document } = loadPage({ hh_period: saved });

    const dateInput = document.getElementById('period-last-date');
    const cycleInput = document.getElementById('period-cycle-length');
    expect(dateInput.value).toBe('2025-01-01');
    expect(cycleInput.value).toBe('28');

    // Prediction should be rendered: 2025-01-01 + 28 days = 2025-01-29
    const prediction = document.getElementById('period-prediction');
    expect(prediction.textContent).toContain('2025');
    expect(prediction.textContent).toContain('January');
  });

  it('shows error and no prediction for invalid cycle length', () => {
    const { window, document } = loadPage();
    const dateInput = document.getElementById('period-last-date');
    const cycleInput = document.getElementById('period-cycle-length');
    dateInput.value = '2025-06-01';
    cycleInput.value = '10'; // invalid: below 20

    document.getElementById('period-submit').click();

    const errorEl = document.getElementById('period-error');
    expect(errorEl.classList.contains('visible')).toBe(true);
    expect(errorEl.textContent.length).toBeGreaterThan(0);
    expect(document.getElementById('period-prediction').textContent).toBe('');
  });

  it('shows error and no prediction for empty date', () => {
    const { document } = loadPage();
    const cycleInput = document.getElementById('period-cycle-length');
    cycleInput.value = '28';
    // date left empty

    document.getElementById('period-submit').click();

    const errorEl = document.getElementById('period-error');
    expect(errorEl.classList.contains('visible')).toBe(true);
    expect(document.getElementById('period-prediction').textContent).toBe('');
  });

  it('renders prediction and persists to localStorage on valid input', () => {
    const { window, document } = loadPage();
    document.getElementById('period-last-date').value = '2025-07-01';
    document.getElementById('period-cycle-length').value = '28';

    document.getElementById('period-submit').click();

    const prediction = document.getElementById('period-prediction');
    expect(prediction.textContent).toContain('July');
    expect(prediction.textContent).toContain('2025');

    const stored = JSON.parse(window.localStorage.getItem('hh_period'));
    expect(stored.lastDate).toBe('2025-07-01');
    expect(stored.cycleLength).toBe(28);
  });
});
