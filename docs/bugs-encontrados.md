# Bugs Encontrados Durante a Automação

Bugs identificados durante o desenvolvimento e execução dos testes automatizados.
Cenários marcados com `@bug` falham propositalmente — a falha É a evidência do defeito.

---

## BUG-001: Login com email contendo espaço no meio não exibe mensagem de erro

| Campo | Detalhe |
|-------|---------|
| **Severidade** | Major |
| **Feature** | Login |
| **Tag** | `@bug` |
| **Origem** | Cenário adicional (edge case criado para cobertura) |
| **Cenário** | Login com email contendo espaço no meio não exibe mensagem de erro do servidor |

**Referência do requisito:**
> Arquivo: `Teste de Automação F1RST vs03 (1).docx`
> Texto: "Login (Para realizar um login valido, você pode utilizar o login 'teste2021@teste.com.br' e senha 'teste') ou criar um usuário próprio para teste."

O requisito solicita implementar login. Para validar a robustez do login, criamos cenários de email inválido. Quando o email contém espaço no meio (`teste2021@ teste.com.br`), o sistema deveria informar ao usuário que as credenciais são inválidas.

**Comportamento esperado:** O sistema exibe `"Your email or password is incorrect!"`.
**Comportamento atual:** Validação HTML5 do browser bloqueia o submit silenciosamente. Nenhum feedback textual do sistema é exibido ao usuário.
**Impacto:** Usuário não recebe feedback claro e consistente.

---

## BUG-002: Busca parcial retorna produtos fora do critério de busca

| Campo | Detalhe |
|-------|---------|
| **Severidade** | Critical |
| **Feature** | Busca |
| **Tag** | `@bug` |
| **Origem** | Requisito direto |
| **Cenário** | Busca por produto existente com nome parcial retorna itens fora do critério |

**Referência do requisito:**
> Arquivo: `PLARD - Teste de QA Manual  Web e API.docx`
> Texto: "Verifique se a lista exibe somente produtos conforme sua busca."

**Comportamento esperado (conforme requisito):** A lista exibe **somente** produtos que correspondem ao termo buscado.
**Comportamento atual:** Ao buscar "Top", o sistema retorna produtos que não contêm "Top" no nome (ex: "little girls mr. panda shirt"). A lista **não** exibe somente produtos conforme a busca.
**Impacto:** Resultado de busca incoerente, descumprindo o requisito de filtragem.

---

## BUG-003: Busca com espaços em branco retorna todos os produtos

| Campo | Detalhe |
|-------|---------|
| **Severidade** | Minor |
| **Feature** | Busca |
| **Tag** | `@bug` |
| **Origem** | Cenário adicional (edge case criado para cobertura) |
| **Cenário** | Busca com espaços em branco retorna todos os produtos ao invés de nenhum |

**Referência do requisito:**
> Arquivo: `PLARD - Teste de QA Manual  Web e API.docx`
> Texto: "Realize a busca de um produto"

O requisito solicita validar a funcionalidade de busca. Como cenário de borda, verificamos o comportamento com input vazio/espaços.

**Comportamento esperado:** Busca por `"   "` (espaços) retorna nenhum resultado ou mensagem informativa.
**Comportamento atual:** Sistema trata como busca vazia e retorna todos os 34 produtos.
**Impacto:** Comportamento inconsistente na funcionalidade de busca.

---

## BUG-004: Checkout com carrinho vazio não exibe mensagem informativa

| Campo | Detalhe |
|-------|---------|
| **Severidade** | Minor |
| **Feature** | Checkout |
| **Tag** | `@bug` |
| **Origem** | Cenário adicional (edge case criado para cobertura) |
| **Cenário** | Validar checkout com carrinho vazio |

**Referência do requisito:**
> Arquivo: `Teste de Automação F1RST vs03 (1).docx`
> Texto: "Validar os produtos incluídos no carrinho na tela de pagamento."

O requisito solicita validar produtos no checkout. Como cenário negativo, verificamos o comportamento sem produtos.

**Comportamento esperado:** Sistema exibe mensagem informando carrinho vazio e impede prosseguir para pagamento.
**Comportamento atual:** Página não valida se existem produtos no carrinho.
**Impacto:** Usuário pode chegar ao checkout sem produtos.

---

## BUG-005: Violações de acessibilidade (WCAG 2.1 nível A)

| Campo | Detalhe |
|-------|---------|
| **Severidade** | Major |
| **Feature** | Acessibilidade |
| **Tag** | `@bug @a11y` |
| **Origem** | Cenário adicional (qualidade não-funcional) |
| **Páginas afetadas** | Home, Login, Produtos, Carrinho |

**Referência do requisito:** Não há requisito explícito de acessibilidade nos documentos. Este cenário foi adicionado como boa prática de QA Sênior para verificar conformidade com WCAG 2.1.

**Comportamento esperado:** Páginas atendem critérios WCAG 2.1 nível A (sem violações críticas/sérias).
**Comportamento atual:** Múltiplas violações de acessibilidade em todas as páginas.
**Impacto:** Exclusão de usuários com deficiência.

---

## Resumo

| Bug | Severidade | Origem | Feature |
|-----|-----------|--------|---------|
| BUG-002 | **Critical** | **Requisito direto** | Busca |
| BUG-001 | Major | Cenário adicional | Login |
| BUG-003 | Minor | Cenário adicional | Busca |
| BUG-004 | Minor | Cenário adicional | Checkout |
| BUG-005 | Major | Cenário adicional | Acessibilidade |

> **Nota:** O BUG-002 é o mais crítico pois descumpre diretamente o requisito documentado:
> *"Verifique se a lista exibe somente produtos conforme sua busca."*

---

## Como executar

```bash
# Executar APENAS cenários de bug (evidencia defeitos)
npx cypress run --env TAGS='@bug'

# Executar IGNORANDO bugs (suite "verde")
npx cypress run --env TAGS='not @bug'

# Suite completa (inclui bugs - terá falhas esperadas)
npm test
```
