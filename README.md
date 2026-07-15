# Automation QA - Cypress + Cucumber (BDD)

Projeto de automação de testes funcionais (Web e API) desenvolvido com **Cypress**, **Cucumber** e **JavaScript**, seguindo a abordagem BDD e princípios SOLID/Clean Code.

---

## Arquitetura do Projeto

```
automation-qa-project/
├── .github/workflows/
│   └── ci.yml                     # Pipeline CI/CD (GitHub Actions)
├── cypress/
│   ├── e2e/
│   │   ├── features/              # Cenários Gherkin (.feature)
│   │   │   ├── web/
│   │   │   │   ├── login.feature
│   │   │   │   ├── search.feature
│   │   │   │   ├── cart.feature
│   │   │   │   ├── checkout.feature
│   │   │   │   └── accessibility.feature
│   │   │   └── api/
│   │   │       ├── trello.feature
│   │   │       └── product-search.feature
│   │   └── step_definitions/      # Implementação dos steps
│   │       ├── web/
│   │       └── api/
│   ├── fixtures/                  # Massa de dados (JSON)
│   ├── support/
│   │   ├── pages/                 # Page Objects
│   │   │   ├── BasePage.js        # Classe base (herança)
│   │   │   ├── LoginPage.js
│   │   │   ├── SearchPage.js
│   │   │   ├── ProductPage.js
│   │   │   ├── CartPage.js
│   │   │   └── CheckoutPage.js
│   │   ├── services/              # Service Objects (API)
│   │   │   ├── BaseService.js     # Classe base (herança)
│   │   │   ├── TrelloService.js
│   │   │   └── ProductSearchService.js
│   │   ├── reporters/
│   │   │   ├── generate-report.js
│   │   │   └── allure-config.js
│   │   ├── commands.js            # Custom Commands
│   │   ├── hooks.js               # Before / After hooks
│   │   └── e2e.js                 # Support file principal
│   └── reports/                   # Relatórios (auto-gerados)
├── docs/
│   ├── estrategia-testes.md       # Estratégia de Testes (visão QA Sr)
│   ├── scenarios/                 # Cenários manuais organizados
│   │   ├── README.md
│   │   ├── web-busca.feature
│   │   ├── web-carrinho.feature
│   │   ├── web-checkout.feature
│   │   └── api-busca-produtos.feature
│   └── requisitos/                # Documentos originais do desafio
├── cypress.config.js
├── cypress.env.example.json       # Template de variáveis de ambiente
├── Dockerfile                     # Container para execução isolada
├── docker-compose.yml             # Orquestração de containers
├── package.json
├── .eslintrc.json
├── .dockerignore
├── .gitignore
└── README.md
```

---

## Decisões Técnicas e Princípios

| Aspecto | Escolha | Princípio |
|---------|---------|-----------|
| Framework | Cypress 13 | Requisito do desafio |
| BDD | Cucumber (cypress-cucumber-preprocessor) | Requisito do desafio |
| Page Objects | Classes ES6 com herança (BasePage) | OCP, DRY |
| Service Objects | Classes com herança (BaseService) | SRP, LSP |
| Dados sensíveis | `cypress.env.json` (gitignored) | Security by design |
| Relatórios | Allure + Cucumber HTML Reporter | Rastreabilidade |
| Acessibilidade | cypress-axe (WCAG 2.1) | Qualidade não-funcional |
| CI/CD | GitHub Actions (paralelo) | Shift-left testing |
| Container | Docker (cypress/included) | Reprodutibilidade |
| Lint | ESLint | Qualidade de código |

---

## Pré-requisitos

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Git**
- **Docker** (opcional, para execução em container)
- **Allure CLI** (opcional, para visualizar relatórios Allure)

---

## Instalação

```bash
# 1. Clonar o repositório
git clone <URL_DO_REPOSITORIO>
cd automation-qa-project

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp cypress.env.example.json cypress.env.json
# Edite cypress.env.json com suas credenciais
```

---

## Execução dos Testes

### NPM Scripts

| Comando | Descrição |
|---------|-----------|
| `npm test` | Todos os testes |
| `npm run test:web` | Apenas testes Web (E2E) |
| `npm run test:api` | Apenas testes API |
| `npm run test:smoke` | Smoke tests (gate de qualidade) |
| `npm run test:regression` | Testes de regressão |
| `npm run test:a11y` | Testes de acessibilidade |
| `npm run test:open` | Modo interativo (Cypress UI) |
| `npm run test:headed` | Modo visual |
| `npm run lint` | Análise estática (ESLint) |

### Docker

```bash
# Todos os testes
docker-compose run test-all

# Apenas Web
docker-compose run test-web

# Apenas API
docker-compose run test-api

# Smoke tests
docker-compose run test-smoke
```

### CI/CD

O pipeline GitHub Actions executa automaticamente:
- **Push/PR para main/develop**: lint + testes web + testes api (paralelos)
- **Merge em main**: smoke tests como quality gate

---

## Relatórios

### Cucumber HTML Reporter
```bash
npm run report:generate
# Abre: cypress/reports/html/index.html
```

### Allure Report
```bash
npm run report:allure
# Abre: http://localhost:port (servidor temporário)
```

### Evidências automáticas
- **Screenshots**: Capturados em caso de falha
- **Vídeos**: Gravados em modo headless
- **Allure results**: Histórico, trends, categorias de falha

---

## Tags Disponíveis

| Tag | Descrição | Quando usar |
|-----|-----------|-------------|
| `@smoke` | Funcionalidades críticas | Todo push/PR |
| `@regression` | Cobertura completa | Release candidate |
| `@critical` | Bloqueiam release | Gate de deploy |
| `@edge-case` | Cenários de borda | Validação profunda |
| `@security` | XSS, SQL Injection | Sprint security |
| `@a11y` | Acessibilidade WCAG | Bi-weekly |
| `@web` | Todos os cenários Web | Filtro por tipo |
| `@api` | Todos os cenários API | Filtro por tipo |

---

## Cenários de Teste

### Automatizados (Cypress)

| Feature | Cenários | Tipo |
|---------|----------|------|
| Login | 10 | Web E2E |
| Busca | 14 | Web E2E |
| Carrinho | 10 | Web E2E |
| Checkout | 11 | Web E2E |
| Acessibilidade | 4 | Web a11y |
| API Trello | 13 | API Integration |
| API Product Search | 14 | API Integration |
| **Total** | **76** | |

### Manuais (docs/scenarios/)

| Feature | Cenários | Alvo |
|---------|----------|------|
| Busca Web | 15 | Advantage Online Shopping |
| Carrinho Web | 11 | Advantage Online Shopping |
| Checkout Web | 9 | Advantage Online Shopping |
| API Busca | 14 | Advantage API |
| **Total** | **49** | |

---

## APIs Testadas

### Trello API
| Campo | Valor |
|-------|-------|
| Endpoint | `GET /1/actions/592f11060f95a3d3d46a987a` |
| Base URL | `https://api.trello.com` |
| Autenticação | Não necessária (público) |
| Campo validado | `data.list.name` = "Professional" |

### Product Search API
| Campo | Valor |
|-------|-------|
| Endpoint | `GET /catalog/api/v1/products/search` |
| Base URL | `https://www.advantageonlineshopping.com` |
| Parâmetro | `name` (string) |
| Validações | Status, schema, tipos, performance |

---

## Arquitetura de Código (SOLID)

```
BasePage (abstract)              BaseService (abstract)
    ├── LoginPage                    ├── TrelloService
    ├── SearchPage                   └── ProductSearchService
    ├── ProductPage
    ├── CartPage
    └── CheckoutPage
```

| Princípio | Aplicação |
|-----------|-----------|
| **S** - Single Responsibility | Cada Page/Service tem uma única responsabilidade |
| **O** - Open/Closed | BasePage/BaseService extensíveis sem modificação |
| **L** - Liskov Substitution | Services funcionam onde BaseService é esperado |
| **I** - Interface Segregation | Commands específicos e coesos |
| **D** - Dependency Inversion | Steps dependem de abstrações (Page/Service) |

---

## Documentação Adicional

- [Estratégia de Testes](docs/estrategia-testes.md) - Visão completa de governança de qualidade
- [Cenários Manuais](docs/scenarios/README.md) - Cenários Gherkin para execução manual
- [Requisitos Originais](docs/requisitos/) - Documentos do desafio técnico

---

## Autor

**Jose Junior**
QA Engineer
