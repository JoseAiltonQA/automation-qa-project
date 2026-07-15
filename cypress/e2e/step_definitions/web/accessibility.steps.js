import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';

// Steps exclusivos de acessibilidade — nomes únicos para evitar conflito
// com steps de login, search e cart

Given('que a página inicial é carregada para validação de acessibilidade', () => {
  cy.visit('/');
  cy.injectAxe();
});

Given('que a página de login é carregada para validação de acessibilidade', () => {
  cy.visit('/login');
  cy.injectAxe();
});

Given('que a página de produtos é carregada para validação de acessibilidade', () => {
  cy.visit('/products');
  cy.injectAxe();
});

Given('que a página do carrinho é carregada para validação de acessibilidade', () => {
  cy.visit('/view_cart');
  cy.injectAxe();
});

Then('a página não possui violações críticas de acessibilidade', () => {
  cy.checkA11y(null, {
    includedImpacts: ['critical', 'serious'],
  }, (violations) => {
    if (violations.length > 0) {
      const violationLog = violations.map((v) => ({
        rule: v.id,
        impact: v.impact,
        description: v.description,
        nodes: v.nodes.length,
      }));
      cy.log(`Violações encontradas: ${violations.length}`);
      cy.log(JSON.stringify(violationLog, null, 2));
    }
  });
});
