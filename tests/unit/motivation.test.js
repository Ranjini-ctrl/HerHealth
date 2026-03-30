import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('MotivationModule', () => {
  it('quote list has at least 10 entries', () => {
    const { window } = loadPage();
    const quotes = window.MotivationModule.getQuotes();
    expect(Array.isArray(quotes)).toBe(true);
    expect(quotes.length).toBeGreaterThanOrEqual(10);
  });

  it('#motivation-quote element is present after init', () => {
    const { document } = loadPage();
    const el = document.getElementById('motivation-quote');
    expect(el).not.toBeNull();
  });

  it('#motivation-new-quote button is present after init', () => {
    const { document } = loadPage();
    const btn = document.getElementById('motivation-new-quote');
    expect(btn).not.toBeNull();
    expect(btn.textContent).toContain('New Quote');
  });

  it('displays a non-empty quote after init', () => {
    const { document } = loadPage();
    const el = document.getElementById('motivation-quote');
    expect(el.textContent.trim().length).toBeGreaterThan(0);
  });

  it('clicking "New Quote" changes the displayed quote', () => {
    const { document } = loadPage();
    const quoteEl = document.getElementById('motivation-quote');
    const btn = document.getElementById('motivation-new-quote');

    // Collect quotes over multiple clicks to confirm it changes
    const seen = new Set();
    seen.add(quoteEl.textContent);

    for (let i = 0; i < 10; i++) {
      btn.click();
      seen.add(quoteEl.textContent);
    }

    // After 10 clicks we should have seen more than one distinct quote
    expect(seen.size).toBeGreaterThan(1);
  });

  it('displayed quote after init is from the predefined list', () => {
    const { window, document } = loadPage();
    const quotes = window.MotivationModule.getQuotes();
    const el = document.getElementById('motivation-quote');
    const raw = el.textContent.trim();
    // The module wraps quotes in Unicode curly quotes \u201C and \u201D
    // Strip any leading/trailing quote characters (straight or curly)
    const displayed = raw.replace(/^[\u201C"']+|[\u201D"']+$/g, '').trim();
    expect(quotes.some(q => q === displayed)).toBe(true);
  });
});
