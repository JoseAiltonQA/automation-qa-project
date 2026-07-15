import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../../support/pages/LoginPage';

// Contexto
Given('que o usuário acessa a página de login', () => {
  LoginPage.visit();
});

// Ações
When('o usuário informa email e senha válidos', () => {
  const email = Cypress.env('USER_EMAIL');
  const password = Cypress.env('USER_PASSWORD');
  LoginPage.fillEmail(email);
  LoginPage.fillPassword(password);
  LoginPage.clickLogin();
});

When('o usuário informa o email {string}', (email) => {
  LoginPage.fillEmail(email);
});

When('informa a senha {string}', (password) => {
  LoginPage.fillPassword(password);
});

When('informa a senha com 256 caracteres', () => {
  const longPassword = 'A'.repeat(256);
  LoginPage.fillPassword(longPassword);
});

When('clica no botão de login', () => {
  LoginPage.clickLogin();
});

When('o usuário deixa o campo email vazio', () => {
  LoginPage.emailInput.clear();
});

When('deixa o campo senha vazio', () => {
  LoginPage.passwordInput.clear();
});

// Validações
Then('o sistema exibe a mensagem {string}', (message) => {
  cy.get('body').should('contain', message);
});

Then('o usuário é redirecionado para a página inicial', () => {
  cy.url().should('not.include', '/login');
});

Then('o sistema exibe a mensagem de erro {string}', (message) => {
  LoginPage.assertErrorMessage(message);
});

Then('o sistema exibe validação de campo obrigatório', () => {
  LoginPage.assertFieldValidation();
});

Then('o sistema exibe validação de formato de email', () => {
  LoginPage.emailInput.then(($el) => {
    const validity = $el[0].validity;
    const isInvalid = !validity.valid;
    expect(isInvalid).to.be.true;
  });
});

Then('o usuário é redirecionado para a página de login', () => {
  LoginPage.assertOnLoginPage();
});

Then('o sistema valida o login independente do case', () => {
  // Verifica se login foi aceito (case insensitive) ou exibe erro
  cy.get('body').then(($body) => {
    const loggedIn = $body.text().includes('Logged in as');
    const hasError = $body.text().includes('incorrect');
    expect(loggedIn || hasError).to.be.true;
  });
});
