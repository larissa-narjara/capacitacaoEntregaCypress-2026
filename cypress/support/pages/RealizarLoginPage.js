class RealizarLoginPage{
   
    elementos = {
        informarCampoEmail: '[data-cy="login-email"]',
        informarCampoSenha: '[data-cy="login-password"]',
        SelecionarBotaoEntrar: 'button[data-cy="login-submit"]'
    }
 
    preencherEmail(campoEmail){
        cy.get(this.elementos.informarCampoEmail).type(campoEmail)
    }
 
    preencherSenha(campoSenha){
        cy.get(this.elementos.informarCampoSenha).type(campoSenha)
    }
 
    clicaBotaoEntrar(){
        cy.get(this.elementos.SelecionarBotaoEntrar).click()
    }
 
   verificarEmailObrigatorio(){
        cy.get('span[class="err"]').should('have.text',"Informe o e-mail.")
    }
 
    verificarMensagemCampoObrigatorio(mensagemCampoObrigatorio){
        cy.get('span[class="err"]').should('have.text',mensagemCampoObrigatorio)
    }
 
    verificarMensagemDeErro(mensagemErro){
        cy.get('[data-cy="login-error"]')
            .should('be.visible')
            .and('have.text',mensagemErro)
    }
} export default RealizarLoginPage