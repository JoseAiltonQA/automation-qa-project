# language: pt
@web @checkout
Funcionalidade: Validação do checkout
  Como um usuário com produtos no carrinho
  Eu quero prosseguir para o pagamento
  Para validar que os dados estão corretos antes de confirmar a compra

  Contexto:
    Dado que o usuário está logado com email "teste2021@teste.com.br" e senha "teste"
    E o usuário adiciona o produto "Blue Top" ao carrinho
    E acessa o carrinho de compras

  @smoke @critical
  Cenário: Validar produtos na tela de pagamento
    Quando o usuário clica em "Proceed To Checkout"
    Então a tela de checkout exibe o produto "Blue Top"
    E a tela de checkout exibe o preço correto do produto
    E a tela de checkout exibe a quantidade "1"
    E a tela de checkout exibe o subtotal correto
    E a tela de checkout exibe o total da compra

  @smoke @critical
  Cenário: Validar informações de entrega no checkout
    Quando o usuário clica em "Proceed To Checkout"
    Então a tela de checkout exibe o endereço de entrega
    E a tela de checkout exibe o endereço de cobrança
    E os dados de endereço correspondem ao cadastro do usuário

  @regression
  Cenário: Validar múltiplos produtos no checkout
    Dado que o usuário adiciona também o produto "Men Tshirt" ao carrinho
    Quando o usuário clica em "Proceed To Checkout"
    Então a tela de checkout exibe "2" produtos
    E a tela de checkout exibe o produto "Blue Top"
    E a tela de checkout exibe o produto "Men Tshirt"
    E o total é a soma dos subtotais de todos os produtos

  @regression
  Cenário: Validar consistência de preços entre carrinho e checkout
    Quando o usuário anota o total do carrinho
    E clica em "Proceed To Checkout"
    Então o total no checkout é idêntico ao total do carrinho

  @regression
  Cenário: Adicionar comentário ao pedido
    Quando o usuário clica em "Proceed To Checkout"
    E adiciona o comentário "Entregar no período da manhã"
    E clica em "Place Order"
    Então o sistema prossegue para a tela de pagamento

  @regression
  Cenário: Realizar pagamento com dados válidos
    Quando o usuário clica em "Proceed To Checkout"
    E clica em "Place Order"
    E informa o nome no cartão "Jose Junior"
    E informa o número do cartão "4111111111111111"
    E informa o CVC "123"
    E informa o mês de expiração "12"
    E informa o ano de expiração "2028"
    E confirma o pagamento
    Então o sistema exibe a mensagem "Order Placed!"
    E o pedido é confirmado com sucesso

  @regression @edge-case
  Cenário: Tentar checkout sem estar logado
    Dado que o usuário não está logado
    E adiciona um produto ao carrinho
    E acessa o carrinho de compras
    Quando o usuário clica em "Proceed To Checkout"
    Então o sistema solicita login ou registro

  @regression @edge-case
  Cenário: Validar checkout com carrinho vazio
    Dado que o carrinho está vazio
    Quando o usuário tenta acessar a tela de checkout
    Então o sistema exibe mensagem de carrinho vazio
    E não permite prosseguir com o pagamento

  @regression @edge-case
  Cenário: Pagamento com número de cartão inválido
    Quando o usuário clica em "Proceed To Checkout"
    E clica em "Place Order"
    E informa o nome no cartão "Jose Junior"
    E informa o número do cartão "0000000000000000"
    E informa o CVC "123"
    E informa o mês de expiração "12"
    E informa o ano de expiração "2028"
    E confirma o pagamento
    Então o sistema exibe erro de pagamento

  @regression @edge-case
  Cenário: Pagamento com cartão expirado
    Quando o usuário clica em "Proceed To Checkout"
    E clica em "Place Order"
    E informa o nome no cartão "Jose Junior"
    E informa o número do cartão "4111111111111111"
    E informa o CVC "123"
    E informa o mês de expiração "01"
    E informa o ano de expiração "2020"
    E confirma o pagamento
    Então o sistema exibe erro de cartão expirado

  @regression @edge-case
  Cenário: Pagamento com campos obrigatórios vazios
    Quando o usuário clica em "Proceed To Checkout"
    E clica em "Place Order"
    E deixa todos os campos de pagamento vazios
    E confirma o pagamento
    Então o sistema exibe validação de campos obrigatórios
