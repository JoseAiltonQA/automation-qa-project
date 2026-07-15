# language: pt
@api @trello
Funcionalidade: API Trello - Consulta de ação
  Como um usuário da API do Trello
  Eu quero consultar uma ação específica
  Para obter informações sobre atividades de um board

  @smoke @critical
  Cenário: Consultar ação existente com sucesso
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E o campo "id" da resposta é "592f11060f95a3d3d46a987a"
    E a resposta contém a estrutura "data"
    E a resposta contém a estrutura "data.list"
    E o campo "data.list.name" é "Professional"

  @smoke @critical
  Cenário: Validar campo name da estrutura list
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E o campo "data.list.name" existe
    E o campo "data.list.name" é do tipo "string"
    E o campo "data.list.name" não é vazio
    E o campo "data.list.name" é "Professional"

  @regression
  Cenário: Validar estrutura completa da resposta
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E a resposta contém o campo "id"
    E a resposta contém o campo "idMemberCreator"
    E a resposta contém o campo "type"
    E a resposta contém o campo "date"
    E a resposta contém o campo "data"
    E a resposta contém o campo "memberCreator"

  @regression
  Cenário: Validar estrutura do objeto data
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E o campo "data.list.id" existe
    E o campo "data.list.name" existe
    E o campo "data.board.id" existe
    E o campo "data.board.name" existe
    E o campo "data.card.id" existe
    E o campo "data.card.name" existe

  @regression
  Cenário: Validar tipos de dados da resposta
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E o campo "id" é do tipo "string"
    E o campo "type" é do tipo "string"
    E o campo "date" é do tipo "string"
    E o campo "data" é do tipo "object"
    E o campo "memberCreator" é do tipo "object"

  @regression
  Cenário: Validar valores específicos da resposta
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E o campo "type" é "updateCard"
    E o campo "data.board.name" é "Life Goals"
    E o campo "data.card.name" é "Increase revenue by 10%"
    E o campo "data.list.id" é "54a17e9db559f0356ce022e4"

  @regression
  Cenário: Validar headers da resposta
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E o header "content-type" contém "application/json"
    E o header "x-trello-version" existe

  @regression
  Cenário: Validar tempo de resposta da API
    Quando envio uma requisição GET para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta é 200
    E o tempo de resposta é inferior a 5000 milissegundos

  @regression @edge-case
  Cenário: Consultar ação com ID inexistente
    Quando envio uma requisição GET para "/1/actions/000000000000000000000000"
    Então o status code da resposta não é 200
    E a resposta contém mensagem de erro

  @regression @edge-case
  Cenário: Consultar ação com ID em formato inválido
    Quando envio uma requisição GET para "/1/actions/id-invalido-123"
    Então o status code da resposta é 400
    E a resposta contém mensagem de erro

  @regression @edge-case
  Cenário: Consultar ação com ID vazio
    Quando envio uma requisição GET para "/1/actions/"
    Então o status code da resposta é 404

  @regression @edge-case
  Cenário: Enviar requisição com método POST (método incorreto)
    Quando envio uma requisição POST para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta não é 200

  @regression @edge-case
  Cenário: Enviar requisição com método DELETE (método incorreto)
    Quando envio uma requisição DELETE para "/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta não é 200
