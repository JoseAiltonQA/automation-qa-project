# language: pt
# Autor: Jose Junior
# Última atualização: 2026-07-15
# Site: https://advantageonlineshopping.com/#/
# ==============================================================================

@web @search @advantage
Funcionalidade: Busca de produto - Advantage Online Shopping
  Como um usuário do e-commerce Advantage Online Shopping
  Eu quero buscar produtos pelo nome
  Para encontrar rapidamente os itens que desejo comprar

  Contexto:
    Dado que o usuário acessa o site "https://advantageonlineshopping.com/#/"

  # ---------------------------------------------------------------------------
  # CENÁRIOS POSITIVOS
  # ---------------------------------------------------------------------------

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

  # ---------------------------------------------------------------------------
  # CENÁRIOS NEGATIVOS
  # ---------------------------------------------------------------------------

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

  # ---------------------------------------------------------------------------
  # CENÁRIOS DE SEGURANÇA
  # ---------------------------------------------------------------------------

  @regression @security
  Cenário: Busca com caracteres especiais
    Quando o usuário busca por "@#$%^&*()!"
    Então a página exibe mensagem "No results for"
    E nenhum produto é listado
    E nenhum erro de sistema é exibido

  @regression @security
  Cenário: Busca com SQL Injection
    Quando o usuário busca por "'; DROP TABLE products;--"
    Então o sistema não executa nenhum comando SQL
    E a página exibe mensagem "No results for"
    E o site continua funcionando normalmente

  @regression @security
  Cenário: Busca com XSS
    Quando o usuário busca por "<script>alert('XSS')</script>"
    Então nenhum popup de alert é exibido
    E o script não é executado no navegador
    E a página exibe mensagem "No results for"
