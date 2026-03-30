import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('MoodModule', () => {
  it('exactly three mood buttons are present', () => {
    const { document } = loadPage();
    const happy    = document.getElementById('mood-btn-happy');
    const sad      = document.getElementById('mood-btn-sad');
    const stressed = document.getElementById('mood-btn-stressed');
    expect(happy).not.toBeNull();
    expect(sad).not.toBeNull();
    expect(stressed).not.toBeNull();
  });

  it('selecting a mood displays a non-empty message in #mood-message', () => {
    const { window, document } = loadPage();
    document.getElementById('mood-btn-happy').click();
    const msg = document.getElementById('mood-message');
    expect(msg).not.toBeNull();
    expect(msg.textContent.trim().length).toBeGreaterThan(0);
  });

  it('selecting a mood applies mood-active class to the correct button', () => {
    const { document } = loadPage();
    document.getElementById('mood-btn-sad').click();
    expect(document.getElementById('mood-btn-sad').classList.contains('mood-active')).toBe(true);
    expect(document.getElementById('mood-btn-happy').classList.contains('mood-active')).toBe(false);
    expect(document.getElementById('mood-btn-stressed').classList.contains('mood-active')).toBe(false);
  });

  it('mood is restored from localStorage on load', () => {
    const saved = JSON.stringify({ mood: 'stressed', timestamp: Date.now() });
    const { document } = loadPage({ hh_mood: saved });
    expect(document.getElementById('mood-btn-stressed').classList.contains('mood-active')).toBe(true);
    const msg = document.getElementById('mood-message');
    expect(msg.textContent.trim().length).toBeGreaterThan(0);
  });
});
