import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('ExerciseModule', () => {
  it('renders at least 4 exercise cards inside .exercise-cards', () => {
    const { document } = loadPage();
    const cards = document.querySelectorAll('.exercise-cards .card');
    expect(cards.length).toBeGreaterThanOrEqual(4);
  });

  it('renders at least 3 yoga cards inside .yoga-cards', () => {
    const { document } = loadPage();
    const cards = document.querySelectorAll('.yoga-cards .card');
    expect(cards.length).toBeGreaterThanOrEqual(3);
  });

  it('each exercise card has a title and instruction text', () => {
    const { document } = loadPage();
    const cards = document.querySelectorAll('.exercise-cards .card');
    cards.forEach((card) => {
      expect(card.querySelector('h3')).not.toBeNull();
      expect(card.querySelector('p')).not.toBeNull();
    });
  });

  it('each yoga card has a title and instruction text', () => {
    const { document } = loadPage();
    const cards = document.querySelectorAll('.yoga-cards .card');
    cards.forEach((card) => {
      expect(card.querySelector('h3')).not.toBeNull();
      expect(card.querySelector('p')).not.toBeNull();
    });
  });

  it('no iframe has autoplay attribute (Property 14)', () => {
    const { document } = loadPage();
    const iframes = document.querySelectorAll('#exercise-content iframe');
    iframes.forEach((iframe) => {
      expect(iframe.hasAttribute('autoplay')).toBe(false);
      expect(iframe.getAttribute('src') || '').not.toContain('autoplay=1');
    });
  });

  it('ExerciseModule is exposed on window', () => {
    const { window } = loadPage();
    expect(window.ExerciseModule).toBeDefined();
    expect(typeof window.ExerciseModule.init).toBe('function');
  });
});
