import { test, expect } from '@playwright/test';
import { openPlayground, inSection, SECTIONS } from '../helpers';

test.describe('Nível 1 - Formulários Simples', () => {
  test.beforeEach(async ({ page }) => openPlayground(page));

  test('envio vazio mostra as mensagens de campo obrigatório', async ({ page }) => {
    const $ = inSection(page, SECTIONS.formSimples);
    await $('submit-button').click();
    const form = page.getByTestId(SECTIONS.formSimples);
    await expect(form.getByText('Nome é obrigatório')).toBeVisible();
    await expect(form.getByText('Email é obrigatório')).toBeVisible();
    await expect(form.getByText('Senha é obrigatória')).toBeVisible();
    await expect(form.getByText('Você deve aceitar os termos')).toBeVisible();
  });

  test('cadastro válido mostra mensagem de sucesso', async ({ page }) => {
    const $ = inSection(page, SECTIONS.formSimples);
    await $('input-name').fill('Felipe Messias');
    await $('input-email').fill('felipe@exemplo.com');
    await $('input-password').fill('Senha123!');
    await $('input-confirm-password').fill('Senha123!');
    await $('checkbox-terms').check();
    await $('submit-button').click();
    await expect(page.getByTestId(SECTIONS.formSimples).getByText('Formulário enviado com sucesso!')).toBeVisible();
  });

  test('botão Limpar esvazia os campos', async ({ page }) => {
    const $ = inSection(page, SECTIONS.formSimples);
    await $('input-name').fill('Felipe');
    await $('input-email').fill('felipe@exemplo.com');
    await $('clear-button').click();
    await expect($('input-name')).toHaveValue('');
    await expect($('input-email')).toHaveValue('');
  });
});
