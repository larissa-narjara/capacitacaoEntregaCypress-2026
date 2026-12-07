class CadastrarProdutoPage{
   
    elementos = {
        campoNomeProduto: '[id="product-name"]',
        campoCodigoSKU: '[id="product-sku"]',
        campoCategoria: '[id="product-category"]',
        campoFornecedor:'[id="product-supplier"]',
        campoQuantidadeInicial: '[id="product-quantity"]',
        campoEstoqueMinimo:'[id="product-minimum"]',
        campoPrecoUnitario: '[id="product-price"]',
        campoLocalizacao: '[id="product-location"]',
        botaoSalvarProduto: '[data-cy="product-save"]',
        tabelaProdutoCadastrado: '[data-cy="inventory-body"]',
 
    }
 
    preencherNomeProduto() {
        cy.get(this.elementos.campoNomeProduto)
            .type('Mouse sem Fio');
    }
 
    preencherCodigoSKU(){
        cy.get(this.elementos.campoCodigoSKU)
            .type('MOUSE-001');
 
    }
 
    selecionarCategoria() {
        cy.get(this.elementos.campoCategoria)
            .select('Informática');
    }
 
    preencherFornecedor() {
        cy.get(this.elementos.campoFornecedor)
            .type('Fornecedor Teste');
    }

    preencherQuantidade(){
        cy.get(this.elementos.campoQuantidadeInicial)
            .type('4');
    }
 
    preencherEstoqueMinimo(){
        cy.get(this.elementos.campoEstoqueMinimo)
            .type('1');
    }
 
    preencherPrecoUnitario(){
        cy.get(this.elementos.campoPrecoUnitario)
            .type('200.00');
    }

    preencherLocalizacao(){
        cy.get(this.elementos.campoLocalizacao)
            .type('Prateleira 1');
    }
 
    salvarProduto() {
        cy.get(this.elementos.botaoSalvarProduto)
            .click();
    }
 
    verificarProdutoCadastradoTabela() {
        cy.get(this.elementos.tabelaProdutoCadastrado)
            .should('contain', 'Mouse sem Fio');
    }
 
 
} export default CadastrarProdutoPage