# Cadastro de Sócios

Aplicação full stack para cadastrar e consultar sócios de um clube. Ela lista, filtra e cadastra sócios, com os dados gravados em um banco SQL Server.

Projeto feito para praticar desenvolvimento web com C#, React e SQL Server.

## Tecnologias

- **Back-end:** C#, ASP.NET Core (Minimal API) e Entity Framework Core
- **Banco de dados:** SQL Server Express, com migrations do EF Core
- **Front-end:** React, criado com Vite

## Funcionalidades

- Listar todos os sócios, em ordem alfabética
- Filtrar só os sócios com débito
- Cadastrar um sócio novo, com validação de nome obrigatório

## Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/socios` | Lista todos os sócios, por nome |
| GET | `/api/socios/devedores` | Lista os sócios com débito maior que zero |
| POST | `/api/socios` | Cadastra um sócio (`{ "nome": "Ana", "debito": 50 }`) |

## Estrutura

```
cadastro-socios/
├── SociosApi/    API em ASP.NET Core
└── socios-web/   Tela em React
```

## Como rodar

**Pré-requisitos:** .NET SDK, Node.js LTS e SQL Server Express (instância `SQLEXPRESS`).

**1. API**

```bash
cd SociosApi
dotnet tool install --global dotnet-ef
dotnet ef database update
dotnet run
```

A connection string fica em `SociosApi/appsettings.json`. Se a sua instância tiver outro nome, ajuste lá.

**2. Front-end**

Em outro terminal:

```bash
cd socios-web
npm install
npm run dev
```

Abra `http://localhost:5173`. Se a API rodar em outra porta, ajuste o endereço no início de `socios-web/src/App.jsx`.

## Próximos passos

- Editar e excluir sócios, completando o CRUD
- Validação também no formulário
- Testes automatizados
