import contasPage from '../support/pages/contas.pages'

describe('Funcionalidade de Contas', () => {

    const gerarNome = () => 'Conta_' + Math.random().toString(36).substring(2, 9)

    beforeEach(() => {
        cy.login('a@a.com', 'a')
    })

    it('Deve listar contas', () => {

        cy.acessarMenuConta('Listar')

        cy.url().should('include', '/contas')

    })

    it('Deve adicionar conta com nome aleatório', () => {

        const nome = gerarNome()

        cy.acessarMenuConta('Adicionar')

        contasPage.criarConta(nome)

        cy.contains('Conta adicionada com sucesso!')
            .should('be.visible')

    })

    it('Deve impedir conta duplicada', () => {

        cy.acessarMenuConta('Adicionar')

        contasPage.criarConta('contaTeste0')

        cy.contains('Já existe uma conta com esse nome!')
            .should('be.visible')

    })

})