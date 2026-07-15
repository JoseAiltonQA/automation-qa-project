# Cenários de Teste - QA Manual

Cenários documentados em formato Gherkin, organizados por domínio funcional.

## Estrutura

| Arquivo | Domínio | Qtd. Cenários | Criticidade |
|---------|---------|---------------|-------------|
| [web-busca.feature](./web-busca.feature) | Busca de produtos (Web) | 15 | Alta |
| [web-carrinho.feature](./web-carrinho.feature) | Carrinho de compras (Web) | 11 | Alta |
| [web-checkout.feature](./web-checkout.feature) | Checkout/Pagamento (Web) | 9 | Crítica |
| [api-busca-produtos.feature](./api-busca-produtos.feature) | API de busca (REST) | 14 | Alta |

## Site alvo

- **Web:** [Advantage Online Shopping](https://advantageonlineshopping.com/#/)
- **API:** `https://www.advantageonlineshopping.com/catalog/api/v1/products/search`

## Convenções

- Idioma: Português (`# language: pt`)
- Tags de prioridade: `@smoke`, `@critical`, `@regression`
- Tags de tipo: `@edge-case`, `@security`, `@performance`
- Tempo verbal: presente do indicativo / imperativo
- Um cenário = uma validação principal (SRP aplicado a testes)

## Rastreabilidade

Cada cenário pode ser mapeado para um requisito funcional do sistema.
A execução manual deve gerar evidências (screenshots, logs) por cenário.
