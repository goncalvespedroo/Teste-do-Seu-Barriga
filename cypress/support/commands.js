Cypress.Commands.add('login', (email, senha) => {
    cy.visit('https://seubarriga.wcaquino.me/login')

    cy.get('#email').type(email)
    cy.get('#senha').type(senha)
    cy.get('.btn').click()
})

Cypress.Commands.add('acessarMenuConta', (menu) => {
    cy.get('.dropdown-toggle').click()
    cy.contains('a', menu).click()
})