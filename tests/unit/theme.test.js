import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('ThemeModule', () => {
  it('theme toggle button is present in nav', () => {
    const { document } = loadPage();
    const btn = document.getElementById('theme-toggle');
    expect(btn).not.toBeNull();
    // It should be inside the nav
    expect(btn.closest('#main-nav')).not.toBeNull();
  });

  it('default theme is light when no localStorage key is stored', () => {
    const { document } = loadPage(); // no hh_theme in localStorage
    expect(document.body.classList.contains('dark')).toBe(false);
  });

  it('toggling applies dark class to body', () => {
    const { document } = loadPage();
    expect(document.body.classList.contains('dark')).toBe(false);
    // Click the toggle button to trigger ThemeModule.toggle()
    const btn = document.getElementById('theme-toggle');
    btn.click();
    expect(document.body.classList.contains('dark')).toBe(true);
  });

  it('restores dark theme from localStorage on load', () => {
    const { document } = loadPage({ hh_theme: 'dark' });
    expect(document.body.classList.contains('dark')).toBe(true);
  });
});
