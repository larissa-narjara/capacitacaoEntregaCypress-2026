describe('Cadastrar Produto',() => {
 
  beforeEach(() => {
    cy.visit('/')
    cy.login('admin@stockflow.com','123456');
   
  });


 
  it('Cadastrar Produto',() => {
 
    cy.get('[data-cy="nav-new-product"]').click();
 
    cy.get('[id="product-name"]')
      .type('Mouse sem Fio');
 
    cy.get('[id="product-sku"]')
      .type('MOUSE-001');
 
    cy.get('[id="product-category"]')
      .select('Informática');

      cy.get('[id="product-supplier"]')
      .type('Fornecedor Teste');
 
    cy.get('[id="product-quantity"]')
      .type('6');
 
    cy.get('[id="product-minimum"]')
      .type('1');
 
    cy.get('[id="product-price"]')
      .type('200.00');

    cy.get('[id="product-location"]')
      .type('Prateleira 1');
 
    cy.get('[data-cy="product-save"]')
      .click();
 
    cy.get('[data-cy="inventory-body"]')
      .should('contain', 'Mouse sem Fio');
  });



  
 
  it('Cancelar Cadastro de Produto',() =>{
 
    cy.get('[data-cy="nav-new-product"]').click();
 
    cy.get('[id="product-name"]')
      .type('Mouse');
 
    cy.get('[id="product-sku"]')
      .type('MOUSE-001');
 
    cy.get('[id="product-category"]')
      .select('Informática');

      cy.get('[id="product-supplier"]')
      .type('Fornecedor Teste_2');
 
    cy.get('[id="product-quantity"]')
      .type('3');
 
    cy.get('[id="product-minimum"]')
      .type('5');
 
    cy.get('[id="product-price"]')
      .type('150.00');

    cy.get('[id="product-location"]')
      .type('Prateleira 2');
 
    cy.get('[data-cy="product-cancel"]')
      .click();

    cy.get('[id="inventory-new-product"]')
    .should('be.visible');
  });
 
});