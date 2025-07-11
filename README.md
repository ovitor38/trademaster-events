# Inventory Management API

## Executando a aplicação

1. Copie o arquivo `.env.example` para `.env` e preencha as variáveis de ambiente com as informações do seu banco de dados PostgreSQL.

#### bash

```bash
cp .env.example .env
```

#### PowerShell

```
Copy-Item .env.example .env
```

2. Instale as dependências do projeto:

```bash
npm install
```

3. Execute as migrações do banco de dados:

```bash
npm run prisma:migrate
```

4. Gere o arquivo de prisma client:

```bash
npm run prisma:generate
```

5. Inicie a aplicação:

```bash
npm run start:dev
```

## Tech Stack

- **TypeScript**: Superset fortemente tipado de JavaScript que compila para JavaScript puro;
- **Node.js**: ambiente de execução JavaScript;
- **NestJS**: framework para construção de aplicações Node.js eficientes e escaláveis;
- **Prisma**: ORM para Node.js e TypeScript;
- **PostgreSQL**: SGBD (Sistema Gerenciador de Base de Dados) relacional;
- **Jest**: framework de testes em JavaScript;
- **ESLint**: Ferramenta de análise de código estática;
- **Prettier**: Formatador de código;
- **Husky**: Ferramenta para automatizar tarefas pré-commit;
- **Docker**: Plataforma de conteinerização de aplicações;
- **GitHub Actions**: CI/CD para automatizar o fluxo de trabalho de desenvolvimento de software.

## Estrutura do projeto

O projeto é dividido em módulos, cada um responsável por uma parte específica da aplicação. A estrutura básica do projeto é a seguinte:

`inventories-schedule` - Módulo que contém modelos, entidades e serviços relativos às funcionalidades de agendamento.

`inventories-counting` - Módulo que contém modelos, entidades e serviços relativos às funcionalidades a serem usadas durante o inventário ocorrendo em uma unidade, com a contagem de produtos, pesagem e fotografias.

`inventories-completion` - Módulo que contém modelos, entidades e serviços para a finalização do inventário que ocorreu em uma unidade e consolidação dos produtos contados e demais dados.
