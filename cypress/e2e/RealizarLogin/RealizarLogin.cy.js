/// <reference types="cypress" />

import TelaInicialPage from "../../support/pages/TelaInicialPage";
import RealizarLoginPage from "../../support/pages/RealizarLoginPage";

describe('Realizar Login',()=>{
 
    const loginPage = new RealizarLoginPage()
    const telaInicialPage = new TelaInicialPage()
 
    beforeEach(() => {
        cy.visit('/')
    })
    it("Realizar login válido", () =>{ 
        cy.login('admin@stockflow.com','123456');
        telaInicialPage.verificarTelaInicial()
 
    })
 
    it("Realizar login inválido",() =>{
        cy.login('admin@teste','Teste_123')
        loginPage.verificarMensagemDeErro('E-mail ou senha inválidos.');
    })
 
});