import { test, expect } from '@playwright/test';
import { openPlayground, inSection, SECTIONS } from '../helpers';

test.describe('Nível 2 - Waits e Sincronização (sem sleep)', () => {
  test.beforeEach(async ({ page }) => openPlayground(page));

  test('contagem regressiva termina em "Contagem finalizada!"', async ({ page }) => {
    const $ = inSection(page, SECTIONS.waits);
    await expect($('dynamic-text')).toHaveText('Texto inicial');
    await $('start-countdown').click();
    await expect($('dynamic-text')).toContainText('Contando...');
    await expect($('dynamic-text')).toHaveText('Contagem finalizada!', { timeout: 10_000 });
  });

  test('alternar elemento oculta e mostra de novo', async ({ page }) => {
    const $ = inSection(page, SECTIONS.waits);
    await expect($('toggleable-element')).toBeVisible();
    await $('toggle-visibility').click();
    await expect($('toggleable-element')).toBeHidden();
    await $('toggle-visibility').click();
    await expect($('toggleable-element')).toBeVisible();
  });

  test('carregamento lento aparece só depois de ~3s', async ({ page }) => {
    const $ = inSection(page, SECTIONS.waits);
    const msg = page.getByTestId(SECTIONS.waits).getByText('Dados carregados após 3 segundos!');
    await $('slow-load-button').click();
    await expect(msg).toBeHidden();
    await expect(msg).toBeVisible({ timeout: 8_000 });
  });
});
