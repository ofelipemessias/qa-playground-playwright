import { test, expect } from '@playwright/test';
import { openPlayground, inSection, SECTIONS } from '../helpers';

test.describe('Nível 1 - Elementos Básicos', () => {
  test.beforeEach(async ({ page }) => openPlayground(page));

  test('clique simples incrementa o contador', async ({ page }) => {
    const btn = inSection(page, SECTIONS.elementos)('click-button');
    await expect(btn).toHaveText('Clique aqui (0)');
    await btn.click();
    await btn.click();
    await expect(btn).toHaveText('Clique aqui (2)');
  });

  test('duplo clique incrementa o contador de duplo clique', async ({ page }) => {
    const btn = inSection(page, SECTIONS.elementos)('double-click-button');
    await expect(btn).toHaveText('Duplo clique (0)');
    await btn.dblclick();
    await expect(btn).toHaveText('Duplo clique (1)');
  });

  test('campo de texto mostra o contador e o eco do texto', async ({ page }) => {
    const $ = inSection(page, SECTIONS.elementos);
    await $('text-input').fill('Olá');
    await expect($('char-counter')).toHaveText('3/40 caracteres');
    await expect($('text-output')).toHaveText('Você digitou: Olá');
  });

  test('campo de texto limita a 40 caracteres', async ({ page }) => {
    const $ = inSection(page, SECTIONS.elementos);
    await $('text-input').fill('a'.repeat(50));
    await expect($('text-input')).toHaveValue('a'.repeat(40));
    await expect($('char-counter')).toHaveText('40/40 caracteres');
  });

  test('seleção customizada escolhe uma opção', async ({ page }) => {
    const $ = inSection(page, SECTIONS.elementos);
    await $('select-input').click();
    await $('select-option-playwright').click();
    await expect($('select-input')).toContainText('Playwright');
  });

  test('slider atualiza o valor exibido', async ({ page }) => {
    const $ = inSection(page, SECTIONS.elementos);
    await $('range-input').fill('80');
    await expect(page.getByTestId(SECTIONS.elementos).getByText('Intervalo: 80')).toBeVisible();
  });

  test('interruptor alterna aria-checked', async ({ page }) => {
    const toggle = inSection(page, SECTIONS.elementos)('toggle-switch');
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
  });
});
