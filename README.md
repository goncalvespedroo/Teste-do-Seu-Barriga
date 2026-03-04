Automação de Testes com Cypress - Estudo de QA
Este repositório contém a automação de testes funcionais desenvolvida durante meus estudos no Bootcamp de QA da Escola Atlântico Avanti. O objetivo é validar fluxos críticos de uma aplicação web, como o gerenciamento de contas e movimentações.

Tecnologias Utilizadas
Cypress: Framework de automação de testes end-to-end.

JavaScript/Node.js: Linguagem base do projeto.

Git/GitHub: Versionamento de código.

Pré-requisitos
Antes de começar, você precisará ter instalado em sua máquina:

Node.js (recomendado versão LTS).

VS Code ou outra IDE de sua preferência.

Instalação e Execução
Clone o repositório:

Bash
git clone https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
Acesse a pasta do projeto:

Bash
cd NOME_DO_REPOSITORIO
Instale as dependências:

Bash
npm install
Abra a interface do Cypress:

Bash
npx cypress open
Testes Implementados
Atualmente, o projeto conta com os seguintes fluxos:

Exclusão de Contas: Localização dinâmica de registros em tabelas usando seletores CSS avançados e Regex para garantir que a conta correta seja removida.

Validações (Assertions): Verificação de mensagens de sucesso e garantia de que elementos foram removidos do DOM.

Desafios Superados
Como estudante de Ciência da Computação, foquei em aplicar boas práticas de código, como:

Uso de Expressões Regulares (Regex) para lidar com dados dinâmicos na interface.

Escopo de busca (.find()) para evitar cliques em elementos ambíguos em tabelas.

Organização da estrutura de pastas padrão do Cypress para escalabilidade.

Davi Graduando em Ciência da Computação - 5º Período