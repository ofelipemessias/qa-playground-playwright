import { test, expect } from '@playwright/test';
import { openPlayground, inSection, SECTIONS } from '../helpers';

test.describe('Nível 1 - Navegação e Links', () => {
  test.beforeEach(async ({ page }) => openPlayground(page));

  test('começa na Página Inicial com 1 página no histórico', async ({ page }) => {
    const $ = inSection(page, SECTIONS.navegacao);
    await expect($('current-page')).toHaveText('Página Inicial');
    await expect($('history-count')).toHaveText('Histórico: 1 página(s)');
  });

  test('links internos trocam a página atual e crescem o histórico', async ({ page }) => {
    const $ = inSection(page, SECTIONS.navegacao);
    await $('link-about').click();
    await expect($('current-page')).toHaveText('Sobre');
    await expect($('history-count')).toHaveText('Histórico: 2 página(s)');
    await $('link-contact').click();
    await expect($('current-page')).toHaveText('Contato');
    await $('link-products').click();
    await expect($('current-page')).toHaveText('Produtos');
  });

  test('voltar e avançar percorrem o histórico', async ({ page }) => {
    const $ = inSection(page, SECTIONS.navegacao);
    await $('link-about').click();
    await $('link-contact').click();
    await $('button-back').click();
    await expect($('current-page')).toHaveText('Sobre');
    await $('button-forward').click();
    await expect($('current-page')).toHaveText('Contato');
  });
});
