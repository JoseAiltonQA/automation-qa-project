# language: pt
# ==============================================================================
# TESTE QA MANUAL - Cenários Gherkin
# Site: Advantage Online Shopping (https://advantageonlineshopping.com/#/)
# API: https://www.advantageonlineshopping.com/catalog/api/v1/products/search
# ==============================================================================

# ==============================================================================
# PARTE 1: CENÁRIOS WEB
# ==============================================================================

@web @search @advantage
Funcionalidade: Busca de produto - Advantage Online Shopping
  Como um usuário do e-commerce Advantage Online Shopping
  Eu quero buscar produtos pelo nome
  Para encontrar rapidamente os itens que desejo comprar

  Contexto:
    Dado que o usuário acessa o site "https://advantageonlineshopping.com/#/"

  @smoke @critical
  Cenário: Busca por produto existente com nome completo
    Quando o usuário clica no ícone de busca
    E digita "Laptop" no campo de pesquisa
    E pressiona Enter ou clica no botão de buscar
    Então a página exibe resultados de pesquisa
    E todos os resultados contêm "Laptop" no nome
    E cada resultado exibe nome, preço e imagem do produto

  @smoke
  Cenário: Busca por produto existente com nome parcial
    Quando o usuário busca por "Lap"
    Então a página exibe resultados que contêm "Lap" no nome
    E a quantidade de resultados é maior que 0

  @regression
  Cenário: Busca por produto de outra categoria
    Quando o usuário busca por "Headphones"
    Então a página exibe resultados contendo "Headphones"
    E os produtos pertencem à categoria de áudio

  @regression
  Cenário: Busca por produto inexistente
    Quando o usuário busca por "ProdutoXYZ999Inexistente"
    Então a página exibe mensagem "No results for"
    E nenhum produto é listado

  @regression @edge-case
  Cenário: Busca com campo de pesquisa vazio
    Quando o usuário clica no botão de busca sem digitar nenhum termo
    Então o sistema exibe todos os produtos ou mantém a tela atual

  @regression @edge-case
  Cenário: Busca com caracteres especiais
    Quando o usuário busca por "@#$%^&*()!"
    Então a página exibe mensagem "No results for"
    E nenhum produto é listado
    E nenhum erro de sistema é exibido

  @regression @edge-case
  Cenário: Busca com espaços em branco
    Quando o usuário busca por "     "
    Então a página exibe mensagem "No results for" ou mantém a tela atual

  @regression @edge-case
  Cenário: Busca com texto muito longo (200+ caracteres)
    Quando o usuário busca por um texto com mais de 200 caracteres
    Então o sistema processa a requisição sem quebrar
    E a página exibe mensagem "No results for"

  @regression @edge-case
  Cenário: Busca com acentuação
    Quando o usuário busca por "Câmera"
    Então a página processa a requisição sem erro
    E exibe resultados ou mensagem de não encontrado

  @regression @edge-case
  Cenário: Busca com emoji
    Quando o usuário busca por "💻🖱️"
    Então a página processa a requisição sem erro
    E exibe mensagem "No results for"

  @regression @edge-case
  Cenário: Busca com SQL Injection
    Quando o usuário busca por "'; DROP TABLE products;--"
    Então o sistema não executa nenhum comando SQL
    E a página exibe mensagem "No results for"
    E o site continua funcionando normalmente

  @regression @edge-case
  Cenário: Busca com XSS
    Quando o usuário busca por "<script>alert('XSS')</script>"
    Então nenhum popup de alert é exibido
    E o script não é executado no navegador
    E a página exibe mensagem "No results for"

  @regression
  Cenário: Busca case insensitive
    Quando o usuário busca por "laptop"
    Então a página exibe os mesmos resultados da busca por "Laptop"

  @regression
  Cenário: Busca com número
    Quando o usuário busca por "24"
    Então o sistema processa a requisição sem erro

  @regression
  Cenário: Busca e seleção de produto
    Quando o usuário busca por "Laptop"
    E clica no primeiro produto dos resultados
    Então o sistema exibe a página de detalhes do produto
    E o nome do produto contém "Laptop"

# ==============================================================================

@web @cart @advantage
Funcionalidade: Incluir produto no carrinho - Advantage Online Shopping
  Como um usuário que encontrou o produto desejado
  Eu quero adicioná-lo ao carrinho de compras
  Para prosseguir com a compra

  Contexto:
    Dado que o usuário acessa o site "https://advantageonlineshopping.com/#/"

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

  @regression
  Cenário: Verificar atualização do ícone do carrinho
    Dado que o carrinho está vazio
    Quando o usuário adiciona um produto ao carrinho
    Então o ícone do carrinho no header atualiza a quantidade
    E exibe o badge com número "1"

# ==============================================================================

@web @checkout @advantage
Funcionalidade: Validar produtos na tela de pagamento - Advantage Online Shopping
  Como um usuário com produtos no carrinho
  Eu quero validar os dados na tela de pagamento
  Para garantir que a compra está correta antes de confirmar

  Contexto:
    Dado que o usuário está logado no site
    E possui produtos no carrinho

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

# ==============================================================================
# PARTE 2: CENÁRIOS API
# ==============================================================================

@api @search @advantage
Funcionalidade: API de busca de produtos - Advantage Online Shopping
  Como um consumidor da API de busca
  Eu quero pesquisar produtos utilizando a API REST
  Para validar que o serviço retorna dados corretos

  @smoke @critical
  Cenário: Busca por produto existente retorna status 200
    Quando envio uma requisição GET para "https://www.advantageonlineshopping.com/catalog/api/v1/products/search?name=Laptop"
    Então o status code da resposta é 200
    E o content-type da resposta é "application/json"
    E a resposta contém uma lista de produtos

  @smoke @critical
  Cenário: Busca retorna somente produtos que correspondem ao termo
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Laptop"
    Então o status code da resposta é 200
    E todos os produtos retornados contêm "Laptop" no campo "productName"
    E nenhum produto retornado possui nome que não contenha "Laptop"

  @regression
  Cenário: Validar estrutura do JSON de resposta
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Speaker"
    Então o status code da resposta é 200
    E cada produto contém o campo "productId" do tipo "number"
    E cada produto contém o campo "productName" do tipo "string"
    E cada produto contém o campo "price" do tipo "number"
    E cada produto contém o campo "categoryId"
    E cada produto contém o campo "description"

  @regression
  Cenário: Validar que a resposta não contém dados sensíveis
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Laptop"
    Então o status code da resposta é 200
    E a resposta não contém campo "password"
    E a resposta não contém campo "creditCard"
    E a resposta não contém campo "token"

  @regression
  Cenário: Busca por termo inexistente retorna lista vazia
    Quando envio uma requisição GET para a API de busca com o parâmetro name "XYZProdutoInexistente999"
    Então o status code da resposta é 200
    E a resposta contém uma lista vazia de produtos

  @regression @edge-case
  Cenário: Busca sem parâmetro name
    Quando envio uma requisição GET para "https://www.advantageonlineshopping.com/catalog/api/v1/products/search"
    Então o status code da resposta é 200 ou 400
    E a resposta não retorna erro 500

  @regression @edge-case
  Cenário: Busca com caracteres especiais
    Quando envio uma requisição GET para a API de busca com o parâmetro name "@#$%^&*"
    Então o status code da resposta não é 500
    E a resposta retorna lista vazia ou mensagem de erro controlado

  @regression @edge-case
  Cenário: Busca com SQL Injection via API
    Quando envio uma requisição GET para a API de busca com o parâmetro name "'; DROP TABLE products;--"
    Então o status code da resposta não é 500
    E a resposta não contém dados de erro de banco
    E a aplicação continua funcionando

  @regression @edge-case
  Cenário: Busca com texto extremamente longo (500 caracteres)
    Quando envio uma requisição GET para a API de busca com um parâmetro name de 500 caracteres
    Então o status code da resposta não é 500
    E o servidor processa a requisição dentro do timeout

  @regression
  Cenário: Validar tempo de resposta da API
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Laptop"
    Então o status code da resposta é 200
    E o tempo de resposta é inferior a 5 segundos

  @regression
  Cenário: Busca case insensitive via API
    Quando envio uma requisição GET para a API de busca com o parâmetro name "laptop"
    E comparo com a busca pelo parâmetro name "Laptop"
    Então ambas as respostas contêm os mesmos produtos

  @regression
  Cenário: Validar headers da resposta
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Laptop"
    Então o header "content-type" contém "application/json"
    E o header "access-control-allow-origin" existe

  @regression @edge-case
  Cenário: Enviar método POST para endpoint de busca
    Quando envio uma requisição POST para "https://www.advantageonlineshopping.com/catalog/api/v1/products/search"
    Então o status code da resposta é 405 ou 400
    E a resposta indica método não permitido

  @regression @edge-case
  Cenário: Enviar método DELETE para endpoint de busca
    Quando envio uma requisição DELETE para "https://www.advantageonlineshopping.com/catalog/api/v1/products/search"
    Então o status code da resposta é 405 ou 400
