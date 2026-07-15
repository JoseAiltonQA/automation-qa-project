# language: pt
@web @login
Funcionalidade: Login na aplicação Automation Exercise
  Como um usuário cadastrado
  Eu quero realizar login na plataforma
  Para acessar funcionalidades restritas

  Contexto:
    Dado que o usuário acessa a página de login

  @smoke @critical
  Cenário: Login com credenciais válidas
    Quando o usuário informa email e senha válidos
    Então o sistema exibe a mensagem "Logged in as"
    E o usuário é redirecionado para a página inicial

  @regression
  Cenário: Login com email inválido
    Quando o usuário informa o email "email_invalido@inexistente.com"
    E informa a senha "teste"
    E clica no botão de login
    Então o sistema exibe a mensagem de erro "Your email or password is incorrect!"

  @regression
  Cenário: Login com senha incorreta
    Quando o usuário informa o email "teste2021@teste.com.br"
    E informa a senha "senha_errada_123"
    E clica no botão de login
    Então o sistema exibe a mensagem de erro "Your email or password is incorrect!"

  @regression @edge-case
  Cenário: Login com campos vazios
    Quando o usuário deixa o campo email vazio
    E deixa o campo senha vazio
    E clica no botão de login
    Então o sistema exibe validação de campo obrigatório

  @regression @edge-case
  Cenário: Login com email sem formato válido
    Quando o usuário informa o email "emailsemarroba.com"
    E informa a senha "teste"
    E clica no botão de login
    Então o sistema exibe validação de formato de email

  @regression @edge-case
  Cenário: Login com email contendo espaços
    Quando o usuário informa o email "  teste2021@teste.com.br  "
    E informa a senha "teste"
    E clica no botão de login
    Então o sistema exibe a mensagem "Logged in as"

  @regression @edge-case
  Cenário: Login com caracteres especiais no email
    Quando o usuário informa o email "t€$t@#!.com"
    E informa a senha "teste"
    E clica no botão de login
    Então o sistema exibe validação de formato de email

  @regression @edge-case @bug
  Cenário: Login com email contendo espaço no meio não exibe mensagem de erro do servidor
    Quando o usuário informa o email "teste2021@ teste.com.br"
    E informa a senha "teste"
    E clica no botão de login
    Então o sistema exibe a mensagem de erro "Your email or password is incorrect!"

  @regression @edge-case
  Cenário: Login com senha contendo limite máximo de caracteres
    Quando o usuário informa o email "teste2021@teste.com.br"
    E informa a senha com 256 caracteres
    E clica no botão de login
    Então o sistema exibe a mensagem de erro "Your email or password is incorrect!"

  @regression
  Cenário: Login com email em caixa alta
    Quando o usuário informa o email "TESTE2021@TESTE.COM.BR"
    E informa a senha "teste"
    E clica no botão de login
    Então o sistema valida o login independente do case

  @smoke
  Cenário: Logout após login bem-sucedido
    Quando o usuário informa email e senha válidos
    E o usuário clica em "Logout"
    Então o usuário é redirecionado para a página de login
