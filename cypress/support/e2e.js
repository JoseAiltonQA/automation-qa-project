// ***********************************************************
// Support file - carregado antes de cada spec file
// ***********************************************************

import './commands';
import './hooks';

// Tratamento global de exceções não capturadas
Cypress.on('uncaught:exception', (err) => {
  // Ignora erros de terceiros que não afetam os testes
  if (err.message.includes('ResizeObserver loop')) {
    return false;
  }
  if (err.message.includes('Script error')) {
    return false;
  }
  return true;
});
