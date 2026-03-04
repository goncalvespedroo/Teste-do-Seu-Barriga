describe('template spec', () => {
  describe('Funcionalidade de Contas', () => {
  beforeEach(() => {
    cy.visit('https://seubarriga.wcaquino.me/login');
    cy.get('#email').type('a@a.com');
    cy.get('#senha').type('a');
    cy.get('.btn').click();
  });

  it('Deve listar contas', () => {
    cy.get('.dropdown-toggle').click();
    cy.contains('a', 'Listar').click();
    cy.url().should('include', '/contas');
  });

  it('Deve tentar adicionar conta já existente', () => {
    cy.get('.dropdown-toggle').click();
    cy.contains('a', 'Adicionar').click();
    cy.url().should('include', '/addConta');
    cy.get('#nome.form-control').type('contaTeste0')
    cy.get('.btn').click()
    cy.contains('Já existe uma conta com esse nome!').should('be.visible')
  });

const gerarNome = () => 'Conta_' + Math.random().toString(36).substring(2, 9);

it('Deve adicionar conta com nome aleatório', () => {
    const nome = 'Teste_' + gerarNome();
    cy.get('.dropdown-toggle').click();
    cy.contains('a', 'Adicionar').click();
    cy.get('#nome.form-control').type(nome);
    cy.get('.btn').click();
    cy.contains('Conta adicionada com sucesso!').should('be.visible');
});

it('Excluir conta com movimentação ativa', () => {
    cy.get('.dropdown-toggle').click();
    cy.contains('a', 'Listar').click();
    cy.contains('tr', 'Conta para movimentacoes').find('a[href*="removerConta"]').click()
    cy.contains('Conta em uso na movimentações').should('be.visible')
});

it('Excluir conta com movimentação inativa', () => {
    cy.get('.dropdown-toggle').click();
    cy.contains('a', 'Listar').click();cy.contains('tr', /Teste_Conta/i).find('a[href*="removerConta"]').click();
    cy.contains('Conta removida com sucesso!').should('be.visible')
});

});
})