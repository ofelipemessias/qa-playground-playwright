# qa-playground-playwright

![Playwright Tests](https://github.com/ofelipemessias/qa-playground-playwright/actions/workflows/playwright.yml/badge.svg)

Testes automatizados com **Playwright + TypeScript** nos níveis **Iniciante** e **Intermediário** do [QA Playground](https://playground-for-qa.vercel.app/playground), uma plataforma gratuita de desafios de automação criada por Michael Maia.

Projeto de prática. Os testes rodam contra o site público, sem conta e sem login.

## O que está coberto (25 testes)

| Nível | Seção | Testes |
|---|---|---|
| 1 - Iniciante | Elementos Básicos | clique e duplo clique, campo com limite de 40 caracteres, select customizado, slider, interruptor |
| 1 - Iniciante | Formulários Simples | campos obrigatórios, cadastro válido, botão Limpar |
| 1 - Iniciante | Navegação e Links | página inicial, links internos, voltar e avançar |
| 2 - Intermediário | Waits e Sincronização | contagem regressiva, elemento que some e volta, carga lenta de 3s |
| 2 - Intermediário | Tabelas Dinâmicas | busca, ordenação, seleção de linhas, edição |
| 2 - Intermediário | Formulários Complexos | máscara de telefone, erro de formato, campo dependente |

## Decisões

- **Locators por `data-testid`** (`getByTestId`), como o próprio site recomenda.
- **Sem `sleep`/`waitForTimeout`**: toda espera usa as asserções com auto-retry do Playwright (`expect(...).toHaveText`, `toBeVisible`).
- **Helper `inSection`**: alguns testids se repetem na página (ex.: `select-input`), então cada teste procura dentro da seção certa.
- **Espera de hidratação** (`networkidle`) ao abrir a página, senão o React perde o `fill()` em execuções rápidas.
- Testes independentes: cada um abre a página do zero.

## Como rodar

```bash
npm ci
npx playwright install chromium
npm test              # tudo
npm run test:nivel1   # só iniciante
npm run test:nivel2   # só intermediário
npm run test:headed   # com o navegador visível
npm run report        # abre o relatório HTML
```

## CI

O GitHub Actions (`.github/workflows/playwright.yml`) roda os testes a cada push e pull request na `main` e guarda o relatório HTML como artefato.

## Próximos passos

Níveis avançado e expert: API REST, autenticação JWT, pagamentos, iframes e Shadow DOM, e o fluxo E2E completo.

## Licença

MIT
