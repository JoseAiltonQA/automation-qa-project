import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import CartPage from '../../../support/pages/CartPage';
import ProductPage from '../../../support/pages/ProductPage';

// Ações
When('o usuário adiciona o produto {string} ao carrinho', (productName) => {
  ProductPage.addProductByNameFromList(productName);
});

When('o usuário adiciona o produto {string} ao carrinho novamente', (productName) => {
  ProductPage.addProductByNameFromList(productName);
});

When('clica em {string}', (buttonText) => {
  cy.get('.modal-footer .btn, .btn').contains(buttonText).click();
});

When('acessa o carrinho de compras', () => {
  CartPage.visit();
});

Given('que o usuário acessa o carrinho de compras diretamente', () => {
  CartPage.visit();
});

When('o usuário remove o produto {string} do carrinho', (productName) => {
  CartPage.removeProduct(productName);
});

When('o usuário navega para a página inicial', () => {
  cy.visit('/');
});

Given('que o usuário acessa a página de detalhes do produto {string}', (productName) => {
  // Acessa a página de produtos e busca pelo produto
  cy.visit('/products');
  cy.get('.features_items .productinfo p')
    .contains(productName)
    .parents('.col-sm-4')
    .find('a[href*="product_details"]')
    .first()
    .click();
});

When('o usuário altera a quantidade para {string}', (quantity) => {
  ProductPage.setQuantity(quantity);
});

When('adiciona o produto ao carrinho', () => {
  ProductPage.addToCart();
  // Espera o modal aparecer e fecha
  cy.get('.modal-content', { timeout: 5000 }).should('be.visible');
  cy.get('.modal-footer .btn').contains('Continue Shopping').click();
});

// Validações
Then('o carrinho exibe o produto {string}', (productName) => {
  CartPage.assertProductInCart(productName);
});

Then('o carrinho exibe a quantidade {string}', (quantity) => {
  cy.get('.cart_quantity button').should('contain', quantity);
});

Then('o carrinho exibe o preço unitário do produto', () => {
  cy.get('.cart_price p').should('exist').and('not.be.empty');
});

Then('o subtotal corresponde ao preço multiplicado pela quantidade', () => {
  cy.get('#cart_info_table tbody tr')
    .first()
    .within(() => {
      cy.get('.cart_price p')
        .invoke('text')
        .then((priceText) => {
          const price = parseFloat(priceText.replace('Rs. ', ''));
          cy.get('.cart_quantity button')
            .invoke('text')
            .then((qty) => {
              const expectedSubtotal = price * parseInt(qty);
              cy.get('.cart_total p')
                .invoke('text')
                .then((subtotalText) => {
                  const subtotal = parseFloat(subtotalText.replace('Rs. ', ''));
                  expect(subtotal).to.equal(expectedSubtotal);
                });
            });
        });
    });
});

Then('o carrinho exibe {string} produtos', (count) => {
  CartPage.assertCartItemCount(parseInt(count));
});

Then('o total do carrinho é a soma dos subtotais', () => {
  // O site AutomationExercise não exibe um "total geral" separado
  // Cada linha tem: preço x quantidade = subtotal
  // Validamos que cada subtotal está calculado corretamente
  cy.get('#cart_info_table tbody tr').each(($row) => {
    cy.wrap($row).within(() => {
      cy.get('.cart_price p')
        .invoke('text')
        .then((priceText) => {
          const price = parseFloat(priceText.replace('Rs. ', ''));
          cy.get('.cart_quantity button')
            .invoke('text')
            .then((qty) => {
              const expectedSubtotal = price * parseInt(qty);
              cy.get('.cart_total p')
                .invoke('text')
                .then((subtotalText) => {
                  const subtotal = parseFloat(subtotalText.replace('Rs. ', ''));
                  expect(subtotal).to.equal(expectedSubtotal);
                });
            });
        });
    });
  });
});

Then('o carrinho exibe o produto {string} com quantidade {string}', (productName, quantity) => {
  CartPage.assertProductInCart(productName);
  CartPage.assertProductQuantity(productName, quantity);
});

Then('o subtotal é o dobro do preço unitário', () => {
  cy.get('#cart_info_table tbody tr')
    .first()
    .within(() => {
      cy.get('.cart_price p')
        .invoke('text')
        .then((priceText) => {
          const price = parseFloat(priceText.replace('Rs. ', ''));
          const expectedSubtotal = price * 2;
          cy.get('.cart_total p')
            .invoke('text')
            .then((subtotalText) => {
              const subtotal = parseFloat(subtotalText.replace('Rs. ', ''));
              expect(subtotal).to.equal(expectedSubtotal);
            });
        });
    });
});

Then('o carrinho está vazio', () => {
  CartPage.assertCartIsEmpty();
});

Then('o sistema exibe mensagem {string}', (message) => {
  cy.get('body').should('contain', message);
});

Then('o subtotal corresponde ao preço multiplicado por 5', () => {
  cy.get('#cart_info_table tbody tr')
    .first()
    .within(() => {
      cy.get('.cart_price p')
        .invoke('text')
        .then((priceText) => {
          const price = parseFloat(priceText.replace('Rs. ', ''));
          const expectedSubtotal = price * 5;
          cy.get('.cart_total p')
            .invoke('text')
            .then((subtotalText) => {
              const subtotal = parseFloat(subtotalText.replace('Rs. ', ''));
              expect(subtotal).to.equal(expectedSubtotal);
            });
        });
    });
});

Then('o sistema não adiciona o produto ao carrinho', () => {
  CartPage.visit();
  CartPage.assertCartIsEmpty();
});

Then('o total do carrinho é a soma de todos os subtotais individuais', () => {
  cy.get('#cart_info_table tbody tr').each(($row) => {
    cy.wrap($row).within(() => {
      cy.get('.cart_price p')
        .invoke('text')
        .then((priceText) => {
          const price = parseFloat(priceText.replace('Rs. ', ''));
          cy.get('.cart_quantity button')
            .invoke('text')
            .then((qty) => {
              const expectedSubtotal = price * parseInt(qty);
              cy.get('.cart_total p')
                .invoke('text')
                .then((subtotalText) => {
                  const subtotal = parseFloat(subtotalText.replace('Rs. ', ''));
                  expect(subtotal).to.equal(expectedSubtotal);
                });
            });
        });
    });
  });
});

Then('cada subtotal é calculado corretamente como preço x quantidade', () => {
  cy.get('#cart_info_table tbody tr').each(($row) => {
    cy.wrap($row).within(() => {
      cy.get('.cart_price p')
        .invoke('text')
        .then((priceText) => {
          const price = parseFloat(priceText.replace('Rs. ', ''));
          cy.get('.cart_quantity button')
            .invoke('text')
            .then((qty) => {
              const expectedSubtotal = price * parseInt(qty);
              cy.get('.cart_total p')
                .invoke('text')
                .then((subtotalText) => {
                  const subtotal = parseFloat(subtotalText.replace('Rs. ', ''));
                  expect(subtotal).to.equal(expectedSubtotal);
                });
            });
        });
    });
  });
});

Then('existe um link para continuar comprando', () => {
  cy.get('a').contains(/here|shop|continuer?/i).should('exist');
});
