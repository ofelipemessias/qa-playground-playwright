import { test, expect } from '@playwright/test';
import { openPlayground, inSection, SECTIONS } from '../helpers';

test.describe('Nível 2 - Tabelas Dinâmicas', () => {
  test.beforeEach(async ({ page }) => openPlayground(page));

  test('tabela inicial tem 5 usuários', async ({ page }) => {
    const rows = page.getByTestId('users-table').locator('tbody tr');
    await expect(rows).toHaveCount(5);
    await expect(page.getByTestId('cell-name-1')).toHaveText('João Silva');
    await expect(page.getByTestId('cell-email-1')).toHaveText('joao@exemplo.com');
  });

  test('busca filtra as linhas', async ({ page }) => {
    const $ = inSection(page, SECTIONS.tabelas);
    await $('table-search').fill('maria');
    const rows = page.getByTestId('users-table').locator('tbody tr');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('Maria Santos');
  });

  test('ordenar por nome alterna crescente e decrescente', async ({ page }) => {
    const $ = inSection(page, SECTIONS.tabelas);
    const names = page.locator('[data-testid^="cell-name-"]');
    await $('sort-name').click();
    await expect(names).toHaveText(['Ana Costa', 'Carlos Ferreira', 'João Silva', 'Maria Santos', 'Pedro Oliveira']);
    await $('sort-name').click();
    await expect(names).toHaveText(['Pedro Oliveira', 'Maria Santos', 'João Silva', 'Carlos Ferreira', 'Ana Costa']);
  });

  test('seleção de linhas atualiza o contador', async ({ page }) => {
    const $ = inSection(page, SECTIONS.tabelas);
    await expect($('selection-count')).toHaveText('0 de 5 linha(s) selecionada(s)');
    await $('select-row-1').check();
    await expect($('selection-count')).toHaveText('1 de 5 linha(s) selecionada(s)');
    await $('select-all').check();
    await expect($('selection-count')).toHaveText('5 de 5 linha(s) selecionada(s)');
    await $('select-all').uncheck();
    await expect($('selection-count')).toHaveText('0 de 5 linha(s) selecionada(s)');
  });

  test('editar mostra qual usuário está sendo editado', async ({ page }) => {
    const $ = inSection(page, SECTIONS.tabelas);
    await $('edit-1').click();
    await expect(page.getByTestId(SECTIONS.tabelas).getByText('Editando João Silva')).toBeVisible();
  });
});
