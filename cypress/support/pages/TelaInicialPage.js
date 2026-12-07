class  TelaInicialPage{
   
    elementos = {
        campoEmail: '[data-cy="login-email"]',
        campoSenha: '[data-cy="login-password"]',
        botaoEntrar: 'button[data-cy="login-submit"]'
    }
 
    verificarTelaInicial(){
        cy.get("#dashboard-new-product").should("be.visible");
    }
 
    clicarMenuMeusDados(){
        cy.get('[data-cy="nav-my-data"]').click();
    }
 
} export default TelaInicialPage