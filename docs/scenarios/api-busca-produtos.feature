# language: pt
# Autor: Jose Junior
# Última atualização: 2026-07-15
# API: https://www.advantageonlineshopping.com/catalog/api/v1/products/search
# ==============================================================================

@api @search @advantage
Funcionalidade: API de busca de produtos - Advantage Online Shopping
  Como um consumidor da API de busca
  Eu quero pesquisar produtos utilizando a API REST
  Para validar que o serviço retorna dados corretos

  # ---------------------------------------------------------------------------
  # CENÁRIOS POSITIVOS
  # ---------------------------------------------------------------------------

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
  Cenário: Busca case insensitive via API
    Quando envio uma requisição GET para a API de busca com o parâmetro name "laptop"
    E comparo com a busca pelo parâmetro name "Laptop"
    Então ambas as respostas contêm os mesmos produtos

  @regression
  Cenário: Validar headers da resposta
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Laptop"
    Então o header "content-type" contém "application/json"
    E o header "access-control-allow-origin" existe

  @regression @performance
  Cenário: Validar tempo de resposta da API
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Laptop"
    Então o status code da resposta é 200
    E o tempo de resposta é inferior a 5 segundos

  # ---------------------------------------------------------------------------
  # CENÁRIOS NEGATIVOS
  # ---------------------------------------------------------------------------

  @regression
  Cenário: Busca por termo inexistente retorna lista vazia
    Quando envio uma requisição GET para a API de busca com o parâmetro name "XYZProdutoInexistente999"
    Então o status code da resposta é 200
    E a resposta contém uma lista vazia de produtos

  @regression
  Cenário: Validar que a resposta não contém dados sensíveis
    Quando envio uma requisição GET para a API de busca com o parâmetro name "Laptop"
    Então o status code da resposta é 200
    E a resposta não contém campo "password"
    E a resposta não contém campo "creditCard"
    E a resposta não contém campo "token"

  # ---------------------------------------------------------------------------
  # CENÁRIOS DE BORDA E SEGURANÇA
  # ---------------------------------------------------------------------------

  @regression @edge-case
  Cenário: Busca sem parâmetro name
    Quando envio uma requisição GET para "https://www.advantageonlineshopping.com/catalog/api/v1/products/search"
    Então o status code da resposta é 200 ou 400
    E a resposta não retorna erro 500

  @regression @security
  Cenário: Busca com caracteres especiais
    Quando envio uma requisição GET para a API de busca com o parâmetro name "@#$%^&*"
    Então o status code da resposta não é 500
    E a resposta retorna lista vazia ou mensagem de erro controlado

  @regression @security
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

  # ---------------------------------------------------------------------------
  # CENÁRIOS DE MÉTODO HTTP
  # ---------------------------------------------------------------------------

  @regression @edge-case
  Cenário: Enviar método POST para endpoint de busca
    Quando envio uma requisição POST para "https://www.advantageonlineshopping.com/catalog/api/v1/products/search"
    Então o status code da resposta é 405 ou 400
    E a resposta indica método não permitido

  @regression @edge-case
  Cenário: Enviar método DELETE para endpoint de busca
    Quando envio uma requisição DELETE para "https://www.advantageonlineshopping.com/catalog/api/v1/products/search"
    Então o status code da resposta é 405 ou 400
