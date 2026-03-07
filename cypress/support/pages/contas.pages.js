class ContasPage {

    get campoNome() { 
        return cy.get('#nome.form-control') 
    }

    get botaoSalvar() { 
        return cy.get('.btn') 
    }

    preencherNome(nome) {
        this.campoNome.clear().type(nome)
    }

    salvar() {
        this.botaoSalvar.click()
    }

    criarConta(nome) {
        this.preencherNome(nome)
        this.salvar()
    }
}

export default new ContasPage()