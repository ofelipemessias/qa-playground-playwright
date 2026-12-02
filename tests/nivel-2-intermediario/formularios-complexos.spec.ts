import { test, expect } from '@playwright/test';
import { openPlayground, inSection, SECTIONS } from '../helpers';

test.describe('Nível 2 - Formulários Complexos', () => {
  test.beforeEach(async ({ page }) => openPlayground(page));

  test('máscara de telefone formata os dígitos', async ({ page }) => {
    const $ = inSection(page, SECTIONS.formComplexo);
    await $('input-phone').fill('17996442381');
    await expect($('input-phone')).toHaveValue('(17) 99644-2381');
  });

  test('telefone incompleto mostra erro de formato', async ({ page }) => {
    const $ = inSection(page, SECTIONS.formComplexo);
    await $('input-phone').fill('123');
    await $('submit-complex-form').click();
    await expect(page.getByTestId(SECTIONS.formComplexo).getByText('Formato inválido. Use (00) 00000-0000')).toBeVisible();
  });

  test('telefone válido não mostra erro de formato', async ({ page }) => {
    const $ = inSection(page, SECTIONS.formComplexo);
    await $('input-phone').fill('17996442381');
    await $('input-number').fill('5');
    await $('submit-complex-form').click();
    await expect(page.getByTestId(SECTIONS.formComplexo).getByText('Formato inválido')).toBeHidden();
  });

  test('campo dependente só aparece quando o checkbox está marcado', async ({ page }) => {
    const $ = inSection(page, SECTIONS.formComplexo);
    await expect($('input-dependent')).toHaveCount(0);
    await $('toggle-dependent').check();
    await expect($('input-dependent')).toBeVisible();
    await $('toggle-dependent').uncheck();
    await expect($('input-dependent')).toHaveCount(0);
  });
});
