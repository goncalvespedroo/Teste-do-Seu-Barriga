import movimentacoesPage from '../support/pages/movimentacoes.pages'

describe('MOVIMENTAÇÕES', () => {

  beforeEach(() => {
    cy.login('fernando123@gmail.com', '1234')
    cy.visit('/movimentacao')
  })

  it('Valor válido', () => {

    movimentacoesPage.preencherFormulario('100')
    movimentacoesPage.salvar()

  })

  it('Valor com vírgula', () => {

    movimentacoesPage.preencherFormulario('100,50')
    movimentacoesPage.salvar()

    cy.contains('Valor deve ser um número')
      .should('be.visible')

  })

})