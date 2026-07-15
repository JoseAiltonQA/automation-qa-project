# Estratégia de Testes

## 1. Objetivo

Garantir a qualidade funcional e não-funcional do e-commerce Automation Exercise,
cobrindo fluxos críticos de negócio (login, busca, carrinho, checkout) e integrações
com APIs externas (Trello, Product Search).

---

## 2. Pirâmide de Testes

```
         ╱╲
        ╱ E2E ╲          ← Cypress Web (UI) - 50 cenários
       ╱────────╲
      ╱ Integração╲      ← Cypress API (REST) - 28 cenários
     ╱──────────────╲
    ╱   Componente    ╲   ← Page Objects / Service Objects (validações unitárias)
   ╱────────────────────╲
  ╱     Estático (Lint)   ╲ ← ESLint + análise de código
 ╱──────────────────────────╲
```

| Nível | Ferramenta | Quantidade | Tempo médio |
|-------|-----------|-----------|-------------|
| E2E Web | Cypress + Cucumber | 50 cenários | ~4 min |
| API | Cypress + Cucumber | 28 cenários | ~30 seg |
| Estático | ESLint | Contínuo | ~5 seg |

---

## 3. Escopo de Testes

### Em escopo (automatizado)

| Funcionalidade | Tipo | Prioridade |
|---|---|---|
| Login/Logout | Web E2E | Crítica |
| Busca de produtos | Web E2E + API | Crítica |
| Carrinho de compras | Web E2E | Crítica |
| Checkout/Pagamento | Web E2E | Crítica |
| API Trello (GET action) | API Integration | Alta |
| API Product Search | API Integration | Alta |
| Acessibilidade (WCAG) | Web a11y | Média |

### Fora de escopo

- Testes de carga/stress (recomendado: k6 ou Artillery em fase futura)
- Testes visuais de regressão (recomendado: Percy ou Applitools)
- Testes mobile nativos

---

## 4. Abordagem por Risco

### Matriz de Risco

| Funcionalidade | Probabilidade de falha | Impacto no negócio | Risco | Cobertura |
|---|---|---|---|---|
| Checkout/Pagamento | Média | Crítico (receita) | Alto | Smoke + Regression + Edge |
| Carrinho | Média | Alto (conversão) | Alto | Smoke + Regression + Edge |
| Login | Baixa | Alto (acesso) | Médio | Smoke + Regression + Edge |
| Busca | Média | Médio (UX) | Médio | Smoke + Regression + Edge |
| API Search | Baixa | Médio | Médio | Smoke + Regression |
| API Trello | Baixa | Baixo | Baixo | Smoke + Regression |

### Critérios de priorização

1. **Impacto financeiro** — fluxos que afetam diretamente receita
2. **Frequência de uso** — funcionalidades mais acessadas
3. **Histórico de falhas** — áreas com bugs recorrentes
4. **Complexidade técnica** — integrações e cálculos

---

## 5. Ambientes

| Ambiente | URL | Uso |
|---|---|---|
| Desenvolvimento | localhost | Desenvolvimento local |
| CI | GitHub Actions | Execução automática (push/PR) |
| Staging | automationexercise.com | Validação pré-release |
| Docker | Container local | Execução isolada/reproduzível |

---

## 6. Critérios de Entrada e Saída

### Entrada (para iniciar execução)

- Build compilando sem erros
- Ambiente acessível e estável
- Massa de dados disponível (fixtures + credenciais)
- Nenhum blocker conhecido no ambiente

### Saída (para aprovar release)

- 100% dos testes `@smoke` passando
- >= 95% dos testes `@regression` passando
- Zero defeitos críticos abertos
- Evidências geradas (screenshots, vídeos, relatório HTML)
- Tempo de execução total < 10 minutos

---

## 7. Tipos de Teste

| Tipo | Tag | Quando executar | Gate? |
|------|-----|-----------------|-------|
| Smoke | `@smoke` | Todo push/PR | Sim (bloqueia merge) |
| Regression | `@regression` | PR para main | Sim |
| Edge case | `@edge-case` | Release candidate | Não |
| Security | `@security` | Sob demanda / Sprint | Não |
| Accessibility | `@a11y` | Sprint (bi-weekly) | Não |
| Performance | `@performance` | Release | Não |

---

## 8. Gestão de Dados de Teste

| Estratégia | Implementação |
|---|---|
| Dados fixos | `cypress/fixtures/*.json` |
| Credenciais | `cypress.env.json` (gitignored) |
| CI/CD | GitHub Secrets |
| Cleanup | `beforeEach` limpa cookies/localStorage |
| Isolamento | Cada teste é independente (sem ordem) |

---

## 9. Gestão de Defeitos

### Classificação

| Severidade | Definição | SLA |
|---|---|---|
| Blocker | Impede fluxo principal | Correção imediata |
| Critical | Funcionalidade core com workaround | 24h |
| Major | Funcionalidade secundária afetada | Sprint corrente |
| Minor | Cosmético / UX | Backlog |

### Fluxo

1. Teste falha → screenshot + vídeo capturados automaticamente
2. Análise: falha real vs. flakiness vs. ambiente
3. Se bug real → abrir issue com evidência + steps to reproduce
4. Retest após fix → validar no mesmo cenário

---

## 10. Métricas de Qualidade

| Métrica | Meta | Como medir |
|---|---|---|
| Taxa de aprovação | >= 95% | Relatório Cucumber |
| Cobertura de requisitos | 100% fluxos críticos | Rastreabilidade feature → requisito |
| Tempo de execução | < 10 min (total) | CI pipeline duration |
| Flakiness rate | < 5% | Histórico de re-runs |
| Defeitos escapados | 0 críticos em produção | Bug tracking |

---

## 11. Ferramentas

| Categoria | Ferramenta | Propósito |
|---|---|---|
| Automação Web | Cypress 13 | Testes E2E |
| BDD | Cucumber | Cenários Gherkin |
| API Testing | Cypress `cy.request` | Validações REST |
| Acessibilidade | cypress-axe | WCAG compliance |
| CI/CD | GitHub Actions | Execução contínua |
| Relatório | Cucumber HTML Reporter | Evidências |
| Container | Docker | Ambiente reproduzível |
| Lint | ESLint | Qualidade de código |
| Versionamento | Git | Controle de versão |

---

## 12. Riscos do Projeto de Teste

| Risco | Mitigação |
|---|---|
| Site alvo fora do ar | OBS no requisito permite URLs alternativas |
| Flakiness em testes Web | Retries configurados (1x em CI) + waits explícitos |
| Dados de teste expirados | Fixtures versionadas + setup/teardown |
| Seletores quebrando | Page Objects centralizam seletores (1 lugar para atualizar) |
| CI lento | Jobs paralelos (web + api simultâneos) |
