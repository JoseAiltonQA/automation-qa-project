# language: pt
# Autor: Jose Junior
# Última atualização: 2026-07-15
# Site: https://advantageonlineshopping.com/#/
# ==============================================================================

@web @cart @advantage
Funcionalidade: Incluir produto no carrinho - Advantage Online Shopping
  Como um usuário que encontrou o produto desejado
  Eu quero adicioná-lo ao carrinho de compras
  Para prosseguir com a compra

  Contexto:
    Dado que o usuário acessa o site "https://advantageonlineshopping.com/#/"

  # ---------------------------------------------------------------------------
  # CENÁRIOS POSITIVOS
  # ---------------------------------------------------------------------------

  @smoke @critical
  Cenário: Adicionar produto ao carrinho a partir da página de detalhes
    Quando o usuário clica no produto "Laptops"
    E seleciona um laptop da lista
    E clica no botão "ADD TO CART"
    Então o ícone do carrinho exibe a quantidade "1"
    E o produto adicionado aparece ao clicar no carrinho

  @smoke @critical
  Cenário: Validar dados do produto no carrinho
    Dado que o usuário adicionou o produto "HP CHROMEBOOK 14 G1(ENERGY STAR)" ao carrinho
    Quando o usuário acessa o carrinho
    Então o carrinho exibe o nome "HP CHROMEBOOK 14 G1(ENERGY STAR)"
    E o carrinho exibe o preço unitário correto
    E o carrinho exibe a quantidade "1"
    E o carrinho exibe a cor selecionada
    E o carrinho exibe a imagem do produto

  @regression
  Cenário: Adicionar múltiplos produtos diferentes ao carrinho
    Dado que o usuário adiciona "HP CHROMEBOOK 14 G1(ENERGY STAR)" ao carrinho
    E adiciona "HP ELITEPAD 1000 G2 TABLET" ao carrinho
    Quando o usuário acessa o carrinho
    Então o carrinho exibe "2" itens
    E o total é a soma dos preços individuais

  @regression
  Cenário: Adicionar mesmo produto mais de uma vez
    Dado que o usuário está na página de detalhes do produto
    Quando o usuário altera a quantidade para "3"
    E clica no botão "ADD TO CART"
    Então o carrinho exibe quantidade "3" para este produto
    E o subtotal é 3 vezes o preço unitário

  @regression
  Cenário: Alterar quantidade antes de adicionar ao carrinho
    Dado que o usuário está na página de detalhes de um produto
    Quando o usuário altera a quantidade para "5"
    E clica no botão "ADD TO CART"
    Então o carrinho exibe quantidade "5"

  @regression
  Cenário: Remover produto do carrinho
    Dado que o usuário possui o produto "HP CHROMEBOOK 14 G1(ENERGY STAR)" no carrinho
    Quando o usuário clica no ícone de remover ao lado do produto
    Então o produto é removido do carrinho
    E o total do carrinho é atualizado

  @regression
  Cenário: Verificar atualização do ícone do carrinho
    Dado que o carrinho está vazio
    Quando o usuário adiciona um produto ao carrinho
    Então o ícone do carrinho no header atualiza a quantidade
    E exibe o badge com número "1"

  # ---------------------------------------------------------------------------
  # CENÁRIOS DE BORDA
  # ---------------------------------------------------------------------------

  @regression @edge-case
  Cenário: Adicionar produto com quantidade zero
    Dado que o usuário está na página de detalhes do produto
    Quando o usuário altera a quantidade para "0"
    Então o botão "ADD TO CART" está desabilitado ou o sistema não permite a adição

  @regression @edge-case
  Cenário: Adicionar produto com quantidade negativa
    Dado que o usuário está na página de detalhes do produto
    Quando o usuário tenta alterar a quantidade para "-1"
    Então o sistema não aceita o valor negativo

  @regression @edge-case
  Cenário: Verificar persistência do carrinho após navegar entre páginas
    Dado que o usuário adicionou um produto ao carrinho
    Quando o usuário navega para a página inicial
    E retorna ao carrinho
    Então os produtos permanecem no carrinho

  @regression @edge-case
  Cenário: Verificar persistência do carrinho após refresh
    Dado que o usuário adicionou um produto ao carrinho
    Quando o usuário atualiza a página (F5)
    Então os produtos permanecem no carrinho
