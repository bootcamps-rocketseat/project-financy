<p align="center">
  <img src="frontend/public/logo.svg" alt="Financy" width="134">
</p>

<h1 align="center">Financy</h1>

<p align="center">
  Desafio prático da pós-graduação Tech Developer 360
</p>

<p align="center">
  <img alt="GitHub top language" src="https://img.shields.io/github/languages/top/bootcamps-rocketseat/project-financy?color=%5965E0">

  <a href="https://www.linkedin.com/in/franciscojunior10/" target="_blank" rel="noopener noreferrer">
    <img alt="Made by" src="https://img.shields.io/badge/made%20by-franciscojunior10-%5965E0">
  </a>

  <img alt="Repository size" src="https://img.shields.io/github/repo-size/bootcamps-rocketseat/project-financy?color=Y65E0">

  <a href="https://github.com/bootcamps-rocketseat/project-financy/main">
    <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/bootcamps-rocketseat/project-financy?color=%5965E0">
  </a>

  <a href="https://github.com/bootcamps-rocketseat/project-financy/issues">
    <img alt="Repository issues" src="https://img.shields.io/github/issues/bootcamps-rocketseat/project-financy?color=%5965E0">
  </a>

  <img alt="GitHub" src="https://img.shields.io/github/license/bootcamps-rocketseat/project-financy?color=Y65E0=%5965E0">

   <a href="https://github.com/bootcamps-rocketseat/project-financy/stargazers">
    <img alt="Stargazers" src="https://img.shields.io/github/stars/bootcamps-rocketseat/project-financy?color=Y65E0">
  </a>
</p>

<p align="center">
  <a href="#sobre-o-projeto-open_file_folder">Sobre o projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#instalação-e-uso-desktop_computer">Instalação e uso</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#tecnologias-hammer_and_wrench">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#decisões-arquiteturais-gear">Decisões Arquiteturais</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#funcionalidades-white_check_mark">Funcionalidades</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#licença-memo">Licença</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#autor-man_technologist">Autor</a>
</p>

## Sobre o projeto :open_file_folder::

O Financy é uma aplicação full stack de controle financeiro pessoal. Cada pessoa pode registrar receitas e despesas, organizar transações em categorias e acompanhar o saldo acumulado e a movimentação do mês em um painel.

## Instalação e uso :desktop_computer::

Use Node.js 24 e npm. O banco de dados local é um arquivo SQLite criado ao aplicar as migrações.

```bash
git clone https://github.com/bootcamps-rocketseat/project-financy.git
cd project-financy
```

### Back-end

A partir da raiz do repositório, prepare o arquivo de configuração.

```bash
cd backend
cp .env.example .env
```

Preencha `JWT_SECRET` no arquivo `backend/.env` com um valor secreto para assinar os tokens da aplicação. Você pode gerar esse valor com `node -e 'console.log(require("node:crypto").randomBytes(32).toString("hex"))'`. As demais variáveis já vêm com os valores para execução local.

| Variável       | Valor local ou finalidade                          |
| -------------- | -------------------------------------------------- |
| `DATABASE_URL` | `file:./prisma/dev.db`                             |
| `PORT`         | `4000`                                             |
| `JWT_SECRET`   | Segredo usado para assinar e validar os tokens JWT |

```bash
npm ci
npm run db:migrate
npm run dev
```

A API GraphQL fica disponível em `http://localhost:4000/graphql`.

### Front-end

Em outro terminal, a partir da raiz do repositório, execute os comandos abaixo.

```bash
cd frontend
cp .env.example .env
npm ci
npm run dev -- --port 5173 --strictPort
```

O arquivo `frontend/.env` define `VITE_GRAPHQL_URL=http://localhost:4000/graphql`. Se você alterar a porta da API, ajuste essa URL. O back-end permite requisições do front-end a partir de `http://localhost:5173`.

Abra `http://localhost:5173`, selecione **Criar conta** e cadastre a primeira transação. Para conferir os totais do mês no painel, use uma data do mês atual.

## Tecnologias :hammer_and_wrench::

| Camada                      | Tecnologias                                                   |
| --------------------------- | ------------------------------------------------------------- |
| Front-end                   | React, TypeScript, Vite, Tailwind CSS e React Router          |
| Dados e formulários         | Apollo Client, TanStack Query, Zustand, React Hook Form e Zod |
| Back-end                    | Node.js, TypeScript, Express, Apollo Server e TypeGraphQL     |
| Persistência e autenticação | Prisma ORM, SQLite, JWT e bcrypt                              |

## Decisões Arquiteturais :gear::

- **API GraphQL.** O front-end usa o Apollo Client para executar consultas e mutações. O TanStack Query gerencia o cache e a atualização dos dados após alterações. [Esquema GraphQL](backend/schema.graphql)
- **Dados por usuário.** A API identifica a pessoa autenticada pelo token JWT no cabeçalho `Authorization: Bearer <token>` e usa seu identificador nas operações de categorias e transações.
- **Vínculo entre transações e categorias.** Cada transação pertence a um usuário e pode ter uma categoria da mesma conta. Para excluir uma categoria em uso, primeiro desvincule ou recategorize suas transações. [Modelo de dados](backend/prisma/schema.prisma)
- **Interface responsiva.** O layout se adapta ao tamanho da tela e usa os estilos compartilhados de cor, tipografia e componentes. [Guia de estilos](frontend/STYLE-GUIDE.md)

### Operações da API

Todas as operações usam o endpoint `/graphql`. As operações de perfil, categorias e transações exigem autenticação.

| Área            | Consultas                                              | Mutações                                                      |
| --------------- | ------------------------------------------------------ | ------------------------------------------------------------- |
| Disponibilidade | `health`                                               |                                                               |
| Conta e perfil  |                                                        | `register`, `login`, `updateUser`                             |
| Categorias      | `categories`                                           | `createCategory`, `updateCategory`, `deleteCategory`          |
| Transações      | `transaction`, `transactions`, `transactionsPaginated` | `createTransaction`, `updateTransaction`, `deleteTransaction` |

## Funcionalidades :white_check_mark::

- [x] Criar conta, entrar e sair da aplicação.
- [x] Ver o saldo acumulado, as receitas e despesas do mês, as transações recentes e o resumo por categoria.
- [x] Cadastrar, editar e excluir receitas e despesas.
- [x] Consultar o histórico paginado e filtrar por descrição, tipo, categoria e período.
- [x] Criar e editar categorias com nome, descrição, ícone e cor, consultar a quantidade de transações vinculadas e excluir categorias sem vínculos.
- [x] Consultar o e-mail cadastrado e atualizar o nome no perfil.

## Licença :memo::

Este projeto está licenciado sob a Licença MIT - consulte o arquivo [LICENÇA](LICENSE) para obter detalhes.

## Autor :man_technologist::

Feito com :heart: meu **franciscojunior10** meu :point_right: [Linkedin](https://www.linkedin.com/in/franciscojunior10/)
