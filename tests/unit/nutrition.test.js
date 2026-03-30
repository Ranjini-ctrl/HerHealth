import { describe, it, expect } from 'vitest';
import { loadPage } from '../helpers/loadPage.js';

describe('NutritionModule', () => {
  it('#nutrition-breakfast card is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('nutrition-breakfast')).not.toBeNull();
  });

  it('#nutrition-lunch card is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('nutrition-lunch')).not.toBeNull();
  });

  it('#nutrition-dinner card is present', () => {
    const { document } = loadPage();
    expect(document.getElementById('nutrition-dinner')).not.toBeNull();
  });

  it('each meal card has a .nutrition-icon element', () => {
    const { document } = loadPage();
    for (const id of ['nutrition-breakfast', 'nutrition-lunch', 'nutrition-dinner']) {
      const card = document.getElementById(id);
      expect(card.querySelector('.nutrition-icon'), `${id} should have .nutrition-icon`).not.toBeNull();
    }
  });

  it('each meal card has a .nutrition-name element', () => {
    const { document } = loadPage();
    for (const id of ['nutrition-breakfast', 'nutrition-lunch', 'nutrition-dinner']) {
      const card = document.getElementById(id);
      expect(card.querySelector('.nutrition-name'), `${id} should have .nutrition-name`).not.toBeNull();
    }
  });
});
