# language: pt
@web @a11y
Funcionalidade: Acessibilidade (WCAG 2.1)
  Como um usuário com necessidades de acessibilidade
  Eu quero navegar no site sem barreiras
  Para utilizar todas as funcionalidades disponíveis

  @regression @a11y @bug
  Cenário: Página inicial atende critérios WCAG nível A
    Dado que a página inicial é carregada para validação de acessibilidade
    Então a página não possui violações críticas de acessibilidade

  @regression @a11y @bug
  Cenário: Página de login atende critérios WCAG nível A
    Dado que a página de login é carregada para validação de acessibilidade
    Então a página não possui violações críticas de acessibilidade

  @regression @a11y @bug
  Cenário: Página de produtos atende critérios WCAG nível A
    Dado que a página de produtos é carregada para validação de acessibilidade
    Então a página não possui violações críticas de acessibilidade

  @regression @a11y @bug
  Cenário: Página do carrinho atende critérios WCAG nível A
    Dado que a página do carrinho é carregada para validação de acessibilidade
    Então a página não possui violações críticas de acessibilidade
