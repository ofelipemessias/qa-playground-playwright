import { Page, Locator } from '@playwright/test';

export const SECTIONS = {
  elementos: 'section-elementos-basicos',
  formSimples: 'section-formularios-simples',
  navegacao: 'section-navegacao-links',
  waits: 'section-waits-sincronizacao',
  tabelas: 'section-tabelas-dinamicas',
  formComplexo: 'section-formularios-complexos',
} as const;

export async function openPlayground(page: Page) {
  await page.goto('/playground');
  await page.getByTestId('section-elementos-basicos').waitFor();
  // Espera a hidratação do React; sem isso o fill() pode ser perdido.
  await page.waitForLoadState('networkidle');
}

/** Escopa o getByTestId em uma seção, porque alguns testids (ex.: select-input) se repetem na página. */
export function inSection(page: Page, section: string) {
  const root = page.getByTestId(section);
  return (testId: string): Locator => root.getByTestId(testId);
}
