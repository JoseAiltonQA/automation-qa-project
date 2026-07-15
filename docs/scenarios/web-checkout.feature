# language: pt
# Autor: Jose Junior
# Última atualização: 2026-07-15
# Site: https://advantageonlineshopping.com/#/
# ==============================================================================

@web @checkout @advantage
Funcionalidade: Validar produtos na tela de pagamento - Advantage Online Shopping
  Como um usuário com produtos no carrinho
  Eu quero validar os dados na tela de pagamento
  Para garantir que a compra está correta antes de confirmar

  Contexto:
    Dado que o usuário está logado no site
    E possui produtos no carrinho

  # ---------------------------------------------------------------------------
  # CENÁRIOS POSITIVOS
  # ---------------------------------------------------------------------------

  @smoke @critical
  Cenário: Validar produto na tela de pagamento
    Quando o usuário acessa o carrinho
    E clica em "CHECKOUT"
    Então a tela de pagamento exibe o nome de cada produto
    E exibe o preço unitário correto de cada produto
    E exibe a quantidade de cada produto
    E exibe o subtotal correto (preço x quantidade)
    E exibe o total geral da compra

  @smoke @critical
  Cenário: Validar total da compra com múltiplos itens
    Dado que o carrinho possui os produtos:
      | Produto                           | Quantidade | Preço    |
      | HP CHROMEBOOK 14 G1(ENERGY STAR)  | 1          | $279.99  |
      | HP ELITEPAD 1000 G2 TABLET        | 2          | $1,009.99|
    Quando o usuário acessa a tela de pagamento
    Então o total exibido é a soma correta: "$2,299.97"

  @regression
  Cenário: Consistência entre carrinho e checkout
    Quando o usuário visualiza o total no carrinho
    E clica em "CHECKOUT"
    Então o total no checkout é idêntico ao total do carrinho
    E os produtos são os mesmos
    E as quantidades são as mesmas

  @regression
  Cenário: Validar dados de envio no checkout
    Quando o usuário acessa a tela de pagamento
    Então o sistema exibe os campos de endereço de entrega
    E exibe o nome do destinatário
    E exibe o endereço completo

  @regression
  Cenário: Validar exibição de imagem do produto no checkout
    Quando o usuário acessa a tela de pagamento
    Então cada produto exibe sua imagem correspondente
    E a imagem carrega corretamente (sem broken image)

  @regression
  Cenário: Validar informações de frete
    Quando o usuário acessa a tela de pagamento
    Então o sistema exibe o valor do frete
    E o total geral inclui o frete

  @regression
  Cenário: Editar carrinho a partir do checkout
    Quando o usuário acessa a tela de pagamento
    E clica em "EDIT CART" ou no link de voltar ao carrinho
    Então o sistema retorna à tela do carrinho
    E os produtos estão intactos

  # ---------------------------------------------------------------------------
  # CENÁRIOS DE BORDA
  # ---------------------------------------------------------------------------

  @regression @edge-case
  Cenário: Tentar checkout sem estar logado
    Dado que o usuário não está logado
    Quando o usuário tenta acessar o checkout
    Então o sistema solicita login antes de prosseguir

  @regression @edge-case
  Cenário: Validar checkout com carrinho vazio
    Dado que o carrinho está vazio
    Quando o usuário tenta acessar o checkout
    Então o sistema não permite prosseguir
    E exibe mensagem informando que o carrinho está vazio
