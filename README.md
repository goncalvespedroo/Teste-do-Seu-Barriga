# Automação de Testes com Cypress - Estudo de QA

Este repositório contém a automação de testes funcionais desenvolvida durante meus estudos no **Bootcamp de QA da Escola Atlântico Avanti**. O objetivo é validar fluxos críticos de uma aplicação web, como o gerenciamento de contas e movimentações.

## Tecnologias Utilizadas

* **Cypress**: Framework de automação de testes end-to-end.
* **JavaScript/Node.js**: Linguagem base do projeto.
* **Git/GitHub**: Versionamento de código.

## Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

* [Node.js](https://nodejs.org/) (recomendado versão LTS).
* [VS Code](https://code.visualstudio.com/) ou outra IDE de sua preferência.

## Instalação e Execução

### 1. Clone o repositório

```bash
git clone https://github.com/goncalvespedroo/Teste-do-Seu-Barriga.git
```

### 2. Acesse a pasta do projeto

```bash
cd Teste-do-Seu-Barriga
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Abra a interface do Cypress

```bash
npx cypress open
```

## Testes Implementados

Atualmente, o projeto conta com os seguintes fluxos:

### ✔️ Exclusão de Contas

* Localização dinâmica de registros em tabelas usando seletores CSS avançados.
* Uso de **Regex** para garantir que a conta correta seja removida.

### ✔️ Validações (Assertions)

* Verificação de mensagens de sucesso.
* Garantia de que elementos foram removidos do DOM.

## Desafios Superados

Como estudante de Ciência da Computação, foquei em aplicar boas práticas de código, como:

* Uso de **Expressões Regulares (Regex)** para lidar com dados dinâmicos na interface.
* Escopo de busca (`.find()`) para evitar cliques em elementos ambíguos em tabelas.
* Organização da estrutura de pastas padrão do Cypress para escalabilidade.

---

**Davi**
Graduando em Ciência da Computação - 5º Período

---

## Próximos Passos

Como você já fez o `git add .`, agora basta finalizar o ciclo para que o README apareça no seu navegador:

### 1. Commit o novo arquivo

```bash
git commit -m "docs: adiciona README detalhado"
```

### 2. Suba para o GitHub

```bash
git push origin main
```

---

Caso queira evoluir o projeto, você pode adicionar:

* Seção de **Como Contribuir**.
* Prints dos testes rodando no Cypress.
* Badge de status do projeto.
* Workflow de CI com GitHub Actions.

