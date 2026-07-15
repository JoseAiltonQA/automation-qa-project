# Decisões Técnicas e Melhorias Implementadas

> Este documento explica o raciocínio por trás de cada decisão técnica do projeto.
> O objetivo é demonstrar não apenas o que foi feito, mas **por que** foi feito
> e como cada escolha reflete o pensamento de um QA Sênior.

---

## Contexto

O desafio solicitava:
1. **Teste Manual (PLARD):** Cenários Gherkin para busca, carrinho e checkout (Web + API)
2. **Teste de Automação:** Framework Cypress + Cucumber + JavaScript com login, busca, carrinho, checkout (Web) e consulta Trello (API)

Entreguei **tudo que foi pedido** e fui além, aplicando práticas que considero essenciais
para um profissional sênior que não apenas executa, mas **pensa qualidade como estratégia**.

---

## O que foi pedido vs. O que foi entregue

| Requisito | Entrega base | Melhoria sênior |
|-----------|-------------|-----------------|
| Cenários Gherkin | Arquivo único com todos os cenários | Organização por domínio em `docs/scenarios/` com rastreabilidade |
| Cypress + Cucumber | Steps funcionais | Arquitetura SOLID com BasePage/BaseService |
| Login, busca, carrinho, checkout | Features implementadas | + Acessibilidade, + segurança (XSS/SQLi), + edge cases |
| API Trello + Search | Cenários básicos | + Validação de schema, tipos, performance, métodos HTTP |
| README com instruções | Instruções de install/run | + Estratégia de testes, + Docker, + CI/CD |

---

## Melhorias e Justificativas

### 1. Organização dos cenários manuais (`docs/scenarios/`)

**O que:** Separei o arquivo monolítico `cenarios-qa-manual.feature` em 4 arquivos por domínio funcional.

**Por que:** Um QA sênior organiza artefatos para **manutenibilidade**. Quando um fluxo muda,
quero alterar apenas um arquivo, não procurar em 200+ linhas. Cada feature tem:
- Metadata (autor, data, site alvo)
- Seções lógicas (positivos → negativos → borda → segurança)
- README índice com visão geral

**Princípio:** Single Responsibility — cada arquivo tem um domínio.

---

### 2. CI/CD com GitHub Actions (`.github/workflows/ci.yml`)

**O que:** Pipeline automatizado com 4 jobs: lint, test-web, test-api (paralelos) e smoke gate.

**Por que:** Testes que não rodam automaticamente no pipeline **não protegem ninguém**.
Um QA sênior não entrega apenas testes — entrega **confiança de que o código não quebrou**.

**Destaques:**
- Web e API rodam em paralelo (reduz tempo de feedback)
- Smoke tests como gate em `main` (nada vai pra produção sem passar)
- Artefatos (screenshots, vídeos) salvos para debugging
- Credenciais via GitHub Secrets (segurança)

**Impacto:** O time descobre problemas em minutos, não em horas.

---

### 3. Variáveis de ambiente (`cypress.env.json`)

**O que:** Credenciais movidas de hardcoded nos `.feature` para variáveis de ambiente.

**Por que:** Hardcoded credentials em repositório é um **anti-pattern de segurança**.
Em um contexto real:
- O repositório pode ser público
- Credenciais podem rotacionar
- Diferentes ambientes usam diferentes credenciais

**Implementação:**
- `cypress.env.json` — arquivo local (gitignored)
- `cypress.env.example.json` — template commitado (orienta outros devs)
- GitHub Secrets — para CI/CD
- Steps usam `Cypress.env('USER_EMAIL')` ao invés de strings literais

---

### 4. Estratégia de Testes (`docs/estrategia-testes.md`)

**O que:** Documento que mapeia pirâmide de testes, matriz de risco, critérios de entrada/saída,
classificação de defeitos e métricas de qualidade.

**Por que:** Um QA sênior responde perguntas como:
- "Quais testes rodar antes de um deploy?"
- "Qual o risco de não testar essa feature?"
- "Como sabemos que a qualidade está boa?"

Este documento responde tudo isso. Mostra que penso **além do código** — penso em governança,
processo e tomada de decisão baseada em risco.

---

### 5. Testes de acessibilidade (`cypress-axe`)

**O que:** Feature de acessibilidade com 4 cenários validando WCAG 2.1 nível A.

**Por que:** Qualidade não é apenas "funciona". Um e-commerce que não é acessível:
- Exclui usuários com deficiência
- Pode violar legislação (Lei Brasileira de Inclusão)
- Perde clientes

**Implementação:**
- `cypress-axe` injeta o motor `axe-core` nas páginas
- Valida violações `critical` e `serious`
- Log detalhado com regra, impacto e quantidade de nós afetados

**Nota:** Validação completa de WCAG requer testes manuais com tecnologias assistivas.
O automatizado é a primeira camada de defesa.

---

### 6. Docker (`Dockerfile` + `docker-compose.yml`)

**O que:** Container baseado em `cypress/included` para execução isolada dos testes.

**Por que:** "Na minha máquina funciona" é o problema que Docker resolve.
- Novo dev no time? `docker-compose run test-all` — pronto.
- CI rodando em Linux mas dev usa Windows? Mesmo resultado.
- Versão de Node diferente? Irrelevante — container é determinístico.

**Implementação:**
- 4 services: `test-web`, `test-api`, `test-smoke`, `test-all`
- Volumes para manter relatórios acessíveis no host
- `.dockerignore` para build otimizado

---

### 7. Relatórios (Cucumber HTML Reporter)

**O que:** Relatório HTML gerado a partir dos resultados dos testes em Cucumber.

**Por que:** Evidências visuais são essenciais para:
- Demonstrar execução e resultados para stakeholders
- Rastrear cenários passando/falhando
- Histórico de execuções

**Configuração:**
- `multiple-cucumber-html-reporter` gera relatório HTML
- Screenshots automáticos em caso de falha
- Vídeos gravados em modo headless
- Script: `npm run report:generate`

---

### 8. Clean Code e SOLID

**O que:** Refatoração completa da camada de suporte (pages, services, hooks, commands).

**Por que:** Código de teste é código — merece a mesma qualidade do código de produção.
Testes mal escritos se tornam um fardo, não um ativo.

**O que apliquei:**

| Princípio | Onde | Como |
|-----------|------|------|
| **S** - Single Responsibility | Cada Page/Service | LoginPage só lida com login |
| **O** - Open/Closed | BasePage, BaseService | Extensíveis por herança, sem modificar a base |
| **L** - Liskov Substitution | TrelloService, ProductSearchService | Usáveis onde BaseService é esperado |
| **I** - Interface Segregation | Commands | `loginWithEnv` separado de `login(email, pwd)` |
| **D** - Dependency Inversion | Steps | Dependem de Page Objects, não de seletores |

**Antes:**
```javascript
// Service repetindo padrão de request em cada método
getAction(actionId) {
  return cy.request({ method: 'GET', url: `${this.baseUrl}/...`, failOnStatusCode: false });
}
```

**Depois:**
```javascript
// BaseService centraliza, TrelloService só define o que é específico
class TrelloService extends BaseService {
  getAction(actionId) {
    return this.get(`/1/actions/${actionId}`);
  }
}
```

---

## Decisões que tomei conscientemente

### O que NÃO adicionei (e por que)

| Item | Motivo de não incluir |
|------|----------------------|
| Testes visuais (Percy) | Overhead alto para um desafio técnico; recomendei na estratégia |
| Testes de carga (k6) | Fora do escopo funcional; recomendei na estratégia |
| TypeScript | O requisito pedia JavaScript; migrar seria desviar do pedido |
| Testes unitários dos Page Objects | Overengineering para este contexto |

### Trade-offs aceitos

- **Retries = 1 em CI:** Preferi 1 retry ao invés de 0 para lidar com flakiness de rede em sites externos, mas não mais que 1 para não mascarar bugs reais.
- **`failOnStatusCode: false` nas APIs:** Necessário para testar cenários negativos (404, 400, 405) sem que Cypress aborte o teste.
- **Credenciais no `cypress.env.json` commitado para facilitar avaliação:** Em produção real, esse arquivo ficaria apenas local. Deixei no repo para que o avaliador possa rodar sem configuração extra.

---

## Como rodar

```bash
# Instalação
npm install

# Todos os testes (excluindo bugs)
npx cypress run --env TAGS='not @bug'

# Específicos
npm run test:web        # Testes Web
npm run test:api        # Testes API
npm run test:smoke      # Gate de qualidade
npm run test:a11y       # Acessibilidade

# Docker (sem precisar de Node local)
docker-compose run test-all

# Relatórios
npm run report:generate     # Cucumber HTML
```

---

## Conclusão

Este projeto vai além de "automatizar cenários". Ele demonstra:

1. **Pensamento estratégico** — Documento de estratégia com pirâmide, riscos e métricas
2. **Preocupação com infra** — CI/CD + Docker para reprodutibilidade
3. **Segurança** — Variáveis de ambiente, validações de XSS/SQLi
4. **Qualidade não-funcional** — Acessibilidade, performance de API
5. **Arquitetura limpa** — SOLID, Clean Code, herança, separação de responsabilidades
6. **Visão de produto** — Não apenas "funciona", mas "funciona para todos, com confiança"
7. **Olhar crítico** — Bugs documentados com referência aos requisitos, severidade e impacto

A pergunta que guiou cada decisão foi:
> "Se eu fosse o QA sênior responsável por este produto em produção, o que eu precisaria ter?"

---

*Jose Junior — QA Engineer*
