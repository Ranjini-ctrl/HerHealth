import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('BannerModule', () => {
  it('tagline "Healthy Women, Stronger World" is present', () => {
    const { document } = loadPage();
    const tagline = document.querySelector('.banner-tagline');
    expect(tagline).not.toBeNull();
    expect(tagline.textContent).toContain('Healthy Women, Stronger World');
  });

  it('at least one quote is rendered in #banner-quote', () => {
    const { document } = loadPage();
    const quoteEl = document.getElementById('banner-quote');
    expect(quoteEl).not.toBeNull();
    expect(quoteEl.textContent.trim().length).toBeGreaterThan(0);
  });
});
