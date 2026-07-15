# language: pt
@web @search
Funcionalidade: Busca de produtos
  Como um usuário da plataforma
  Eu quero buscar produtos pelo nome
  Para encontrar itens desejados rapidamente

  Contexto:
    Dado que o usuário acessa a página de produtos

  @smoke @critical
  Cenário: Busca por produto existente com nome completo
    Quando o usuário busca por "Blue Top"
    Então a lista de produtos exibe resultados contendo "Blue Top"
    E todos os resultados exibem nome do produto
    E todos os resultados exibem preço do produto
    E todos os resultados exibem imagem do produto

  @smoke @bug
  Cenário: Busca por produto existente com nome parcial retorna itens fora do critério
    Quando o usuário busca por "Top"
    Então a lista de produtos exibe resultados contendo "Top"
    E a quantidade de resultados é maior que 0

  @regression
  Cenário: Busca por produto inexistente
    Quando o usuário busca por "ProdutoQueNaoExiste12345"
    Então a lista de produtos não exibe resultados
    E o sistema exibe mensagem informando ausência de resultados

  @regression @edge-case
  Cenário: Busca com campo vazio
    Quando o usuário busca por ""
    Então o sistema exibe todos os produtos disponíveis

  @regression @edge-case
  Cenário: Busca com caracteres especiais
    Quando o usuário busca por "@#$%&*!"
    Então a lista de produtos não exibe resultados

  @regression @edge-case @bug
  Cenário: Busca com espaços em branco retorna todos os produtos ao invés de nenhum
    Quando o usuário busca por "   "
    Então a lista de produtos não exibe resultados

  @regression @edge-case
  Cenário: Busca com texto muito longo
    Quando o usuário busca por um termo com 200 caracteres
    Então o sistema processa a requisição sem erro
    E a lista de produtos não exibe resultados

  @regression @edge-case
  Cenário: Busca com acentuação
    Quando o usuário busca por "Camisão"
    Então a lista de produtos não exibe resultados

  @regression @edge-case
  Cenário: Busca com emoji
    Quando o usuário busca por "👕"
    Então a lista de produtos não exibe resultados

  @regression
  Cenário: Busca com números
    Quando o usuário busca por "500"
    Então o sistema processa a requisição sem erro

  @regression
  Cenário: Busca case insensitive
    Quando o usuário busca por "blue top"
    Então a lista de produtos exibe resultados contendo "Blue Top"

  @regression
  Cenário: Busca por categoria de produto
    Quando o usuário busca por "Men Tshirt"
    Então a lista de produtos exibe resultados contendo "Men Tshirt"
    E todos os resultados pertencem à categoria informada

  @regression @edge-case
  Cenário: Busca com injection SQL
    Quando o usuário busca por "'; DROP TABLE products;--"
    Então o sistema processa a requisição sem erro
    E a lista de produtos não exibe resultados

  @regression @edge-case
  Cenário: Busca com XSS
    Quando o usuário busca por "<script>alert('xss')</script>"
    Então o sistema processa a requisição sem erro
    E nenhum script é executado na página
