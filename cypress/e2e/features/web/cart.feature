# language: pt
@web @cart
Funcionalidade: Carrinho de compras
  Como um usuário da plataforma
  Eu quero adicionar produtos ao carrinho
  Para realizar a compra dos itens desejados

  @smoke @critical
  Cenário: Adicionar um produto ao carrinho
    Dado que o usuário acessa a página de produtos
    Quando o usuário adiciona o produto "Blue Top" ao carrinho
    E clica em "Continue Shopping"
    E acessa o carrinho de compras
    Então o carrinho exibe o produto "Blue Top"
    E o carrinho exibe a quantidade "1"
    E o carrinho exibe o preço unitário do produto
    E o subtotal corresponde ao preço multiplicado pela quantidade

  @smoke @critical
  Cenário: Adicionar múltiplos produtos ao carrinho
    Dado que o usuário acessa a página de produtos
    Quando o usuário adiciona o produto "Blue Top" ao carrinho
    E clica em "Continue Shopping"
    E o usuário adiciona o produto "Men Tshirt" ao carrinho
    E clica em "Continue Shopping"
    E acessa o carrinho de compras
    Então o carrinho exibe "2" produtos
    E o carrinho exibe o produto "Blue Top"
    E o carrinho exibe o produto "Men Tshirt"
    E o total do carrinho é a soma dos subtotais

  @regression
  Cenário: Adicionar mesmo produto múltiplas vezes
    Dado que o usuário acessa a página de produtos
    Quando o usuário adiciona o produto "Blue Top" ao carrinho
    E clica em "Continue Shopping"
    E o usuário adiciona o produto "Blue Top" ao carrinho novamente
    E acessa o carrinho de compras
    Então o carrinho exibe o produto "Blue Top" com quantidade "2"
    E o subtotal é o dobro do preço unitário

  @regression
  Cenário: Remover produto do carrinho
    Dado que o usuário acessa a página de produtos
    E o usuário adiciona o produto "Blue Top" ao carrinho
    E clica em "Continue Shopping"
    E acessa o carrinho de compras
    Quando o usuário remove o produto "Blue Top" do carrinho
    Então o carrinho está vazio
    E o sistema exibe mensagem "Cart is empty!"

  @regression
  Cenário: Alterar quantidade do produto no carrinho
    Dado que o usuário acessa a página de detalhes do produto "Blue Top"
    Quando o usuário altera a quantidade para "5"
    E adiciona o produto ao carrinho
    E acessa o carrinho de compras
    Então o carrinho exibe o produto "Blue Top" com quantidade "5"
    E o subtotal corresponde ao preço multiplicado por 5

  @regression @edge-case
  Cenário: Verificar persistência do carrinho após navegação
    Dado que o usuário acessa a página de produtos
    E o usuário adiciona o produto "Blue Top" ao carrinho
    E clica em "Continue Shopping"
    Quando o usuário navega para a página inicial
    E acessa o carrinho de compras
    Então o carrinho exibe o produto "Blue Top"

  @regression @edge-case
  Cenário: Adicionar produto com quantidade zero
    Dado que o usuário acessa a página de detalhes do produto "Blue Top"
    Quando o usuário altera a quantidade para "0"
    E adiciona o produto ao carrinho
    Então o sistema não adiciona o produto ao carrinho

  @regression @edge-case
  Cenário: Adicionar produto com quantidade negativa
    Dado que o usuário acessa a página de detalhes do produto "Blue Top"
    Quando o usuário altera a quantidade para "-1"
    E adiciona o produto ao carrinho
    Então o sistema não adiciona o produto ao carrinho

  @regression
  Cenário: Verificar cálculo do total com múltiplos produtos
    Dado que o usuário acessa a página de produtos
    Quando o usuário adiciona o produto "Blue Top" ao carrinho
    E clica em "Continue Shopping"
    E o usuário adiciona o produto "Men Tshirt" ao carrinho
    E acessa o carrinho de compras
    Então o total do carrinho é a soma de todos os subtotais individuais
    E cada subtotal é calculado corretamente como preço x quantidade

  @regression @edge-case
  Cenário: Carrinho vazio exibe mensagem adequada
    Dado que o usuário acessa o carrinho de compras diretamente
    Então o carrinho está vazio
    E o sistema exibe mensagem "Cart is empty!"
    E existe um link para continuar comprando
