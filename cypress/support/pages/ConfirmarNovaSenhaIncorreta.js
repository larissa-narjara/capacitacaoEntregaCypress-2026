class ConfirmarNovaSenhaIncorretaPage{
   
    elementos = {
        informarCampoSenha: '#profile-password',
        informarCampoConfirmarSenha: '#profile-confirm',
        SelecionarBotaoSalvar: '[data-cy="profile-save"]'
    }
 
    preencherSenha(campoSenha){
        cy.get(this.elementos.informarCampoSenha).type(campoSenha)
    }
 
    preencherConfirmarSenha(ConfirmarNovaSenha){
        cy.get(this.elementos.informarCampoConfirmarSenha).type(ConfirmarNovaSenha)
    }
 
    clicaBotaoSalvar(){
        cy.get(this.elementos.SelecionarBotaoSalvar).click()
    }
 
    verificarMensagemDeErro(mensagemDeErro){
        cy.get('#profile-error')
            .should('be.visible')
            .and('have.text',mensagemDeErro)
    }
} export default ConfirmarNovaSenhaIncorretaPage