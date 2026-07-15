# language: pt
@api @search @advantage
Funcionalidade: API de busca de produtos - Advantage Online Shopping
  Como um consumidor da API de busca
  Eu quero pesquisar produtos pelo nome
  Para verificar se a lista retorna apenas itens relevantes

  @smoke @critical
  Cenário: Busca por produto existente retorna resultados
    Quando envio uma requisição GET para a API de busca com o termo "Laptop"
    Então o status code da resposta é 200
    E a resposta contém uma lista de produtos
    E todos os produtos retornados contêm "Laptop" no nome

  @smoke @critical
  Cenário: Validar status code da resposta
    Quando envio uma requisição GET para a API de busca com o termo "Speaker"
    Então o status code da resposta é 200
    E o header "content-type" contém "application/json"

  @regression
  Cenário: Busca retorna somente produtos que correspondem ao termo
    Quando envio uma requisição GET para a API de busca com o termo "Mouse"
    Então o status code da resposta é 200
    E a lista de produtos não está vazia
    E todos os produtos retornados contêm "Mouse" no nome ou descrição
    E nenhum produto fora do critério de busca é retornado

  @regression
  Cenário: Validar estrutura do produto retornado
    Quando envio uma requisição GET para a API de busca com o termo "Laptop"
    Então o status code da resposta é 200
    E cada produto contém o campo "productId"
    E cada produto contém o campo "productName"
    E cada produto contém o campo "price"
    E cada produto contém o campo "categoryId"

  @regression
  Cenário: Validar tipos de dados dos campos do produto
    Quando envio uma requisição GET para a API de busca com o termo "Laptop"
    Então o status code da resposta é 200
    E o campo do produto "productId" é do tipo "number"
    E o campo do produto "productName" é do tipo "string"
    E o campo do produto "price" é do tipo "number"

  @regression
  Cenário: Busca por termo inexistente retorna lista vazia
    Quando envio uma requisição GET para a API de busca com o termo "XYZProdutoInexistente999"
    Então o status code da resposta é 200
    E a lista de produtos está vazia

  @regression @edge-case
  Cenário: Busca com campo vazio
    Quando envio uma requisição GET para a API de busca com o termo ""
    Então o status code da resposta é 200

  @regression @edge-case
  Cenário: Busca com caracteres especiais
    Quando envio uma requisição GET para a API de busca com o termo "@#$%^&*"
    Então o status code da resposta não é 500
    E a resposta não contém erro de servidor

  @regression @edge-case
  Cenário: Busca com espaços em branco
    Quando envio uma requisição GET para a API de busca com o termo "   "
    Então o status code da resposta não é 500

  @regression @edge-case
  Cenário: Busca com SQL Injection
    Quando envio uma requisição GET para a API de busca com o termo "'; DROP TABLE products;--"
    Então o status code da resposta não é 500
    E a resposta não contém erro de servidor

  @regression @edge-case
  Cenário: Busca com texto muito longo (500 caracteres)
    Quando envio uma requisição GET para a API de busca com um termo de 500 caracteres
    Então o status code da resposta não é 500

  @regression
  Cenário: Validar tempo de resposta da busca
    Quando envio uma requisição GET para a API de busca com o termo "Laptop"
    Então o status code da resposta é 200
    E o tempo de resposta é inferior a 5000 milissegundos

  @regression
  Cenário: Busca case insensitive
    Quando envio uma requisição GET para a API de busca com o termo "laptop"
    Então o status code da resposta é 200
    E a resposta contém os mesmos resultados que a busca por "Laptop"

  @regression @edge-case
  Cenário: Busca com acentuação
    Quando envio uma requisição GET para a API de busca com o termo "Câmera"
    Então o status code da resposta não é 500

  @regression @edge-case
  Cenário: Busca com emoji
    Quando envio uma requisição GET para a API de busca com o termo "💻"
    Então o status code da resposta não é 500
