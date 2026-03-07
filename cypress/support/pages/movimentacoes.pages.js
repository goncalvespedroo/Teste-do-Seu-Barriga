class MovimentacoesPage {

  get tipo() { return cy.get('#tipo') }
  get dataTransacao() { return cy.get('#data_transacao') }
  get dataPagamento() { return cy.get('#data_pagamento') }
  get descricao() { return cy.get('#descricao') }
  get interessado() { return cy.get('#interessado') }
  get valor() { return cy.get('#valor') }
  get conta() { return cy.get('#conta') }
  get statusPago() { return cy.get('#status_pago') }

  preencherFormulario(valor) {
    this.tipo.select('Receita')
    this.dataTransacao.type('01/03/2025')
    this.dataPagamento.type('01/03/2025')
    this.descricao.type('Teste QA')
    this.interessado.type('Cliente QA')
    this.valor.type(valor)
    this.conta.select('conta qa')
    this.statusPago.check()
  }

  salvar() {
    cy.contains('Salvar').click()
  }

}

export default new MovimentacoesPage()