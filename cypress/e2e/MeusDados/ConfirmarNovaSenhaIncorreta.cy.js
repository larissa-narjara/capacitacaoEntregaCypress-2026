
describe('Atualizar suas informações de acesso e identificação',() => {
 
  beforeEach(() => {
    cy.visit('/');
    cy.login('admin@stockflow.com','123456');
    cy.get('[data-cy="nav-profile"]').click();
  });

  it('Confirmar Nova Senha Incorreta', () => {
 
    cy.get('[id="profile-password"]')
      .type('123456');
 
    cy.get('[id="profile-confirm"]')
      .type('Teste123');
 
    cy.get('[data-cy="profile-save"]')
      .click();
 
    cy.get('[data-cy="profile-error"]')
      .should('contain', 'A confirmação da senha não confere.');

  });
 
})
 