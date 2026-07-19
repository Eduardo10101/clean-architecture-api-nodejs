# 🚀 Clean Architecture API Node.js

API REST desenvolvida com **Node.js e Express**, utilizando princípios de **Clean Architecture**, separando responsabilidades entre Controllers, Services, Repositories e Models.

O projeto consiste em uma API de gerenciamento de **produtos e categorias**, com integração ao banco de dados MySQL e aplicação de regras de negócio na camada de serviços.

---

# 📌 Tecnologias utilizadas

## Backend

- Node.js
- Express.js
- JavaScript (ES Modules)
- MySQL
- mysql2/promise
- dotenv
- CORS

## Arquitetura

- Clean Architecture
- Repository Pattern
- Service Layer
- MVC adaptado

---

# 🏗️ Arquitetura do projeto

O projeto segue uma separação de responsabilidades:

```
Cliente
   |
   ↓
Routes
   |
   ↓
Controllers
   |
   ↓
Services
   |
   ↓
Repositories
   |
   ↓
Database
```

Cada camada possui uma responsabilidade específica:

### 📍 Routes

Responsável pelo gerenciamento das rotas da API e direcionamento das requisições.

### 📍 Controllers

Responsável por receber as requisições HTTP, chamar os serviços necessários e retornar respostas ao cliente.

### 📍 Services

Camada responsável pelas regras de negócio da aplicação, validações e controle do fluxo dos dados.

### 📍 Repositories

Responsável pela comunicação direta com o banco de dados, isolando as consultas SQL do restante da aplicação.

### 📍 Models

Representam as entidades utilizadas no sistema.

---

# 📂 Estrutura do projeto

```
clean-architecture-api-nodejs

├── config
│   └── env.js
│
├── controllers
│   ├── CategoryController.js
│   └── ProductController.js
│
├── database
│   └── connection.js
│
├── middlewares
│   └── errorHandler.js
│
├── models
│   ├── CategoryModel.js
│   └── ProductModel.js
│
├── repositories
│   ├── CategoryRepository.js
│   └── ProductRepository.js
│
├── routes
│   ├── category.routes.js
│   └── product.routes.js
│
├── services
│   ├── CategoryService.js
│   └── ProductService.js
│
├── app.js
└── server.js
```

---

# ⚙️ Funcionalidades

## 📦 Produtos

- Listagem de produtos
- Busca de produtos por categoria
- Cadastro de produtos
- Atualização de produtos
- Exclusão de produtos
- Controle de produtos destacados


## 🗂️ Categorias

- Listagem de categorias
- Busca de categoria por ID
- Cadastro de categorias
- Atualização de categorias
- Exclusão de categorias

---

# 🔐 Regras de negócio implementadas

A aplicação possui regras de negócio aplicadas na camada Service.

## Produtos

✅ Validação de campos obrigatórios

✅ Validação de preço

✅ Validação de quantidade em estoque

✅ Verificação de existência da categoria

✅ Bloqueio de cadastro em categorias desativadas

✅ Controle de produtos em destaque

✅ Limitação de quantidade de produtos destacados


## Categorias

✅ Bloqueio da exclusão de categorias que possuem produtos vinculados

---

# 🔗 Endpoints da API

## Produtos

### Listar produtos

```
GET /produtos
```

---

### Criar produto

```
POST /produtos
```

Exemplo:

```json
{
 "nome": "Notebook",
 "descricao": "Notebook gamer",
 "preco": 3500,
 "quantidade_estoque": 10,
 "status": 1,
 "marca": "Marca",
 "modelo": "Modelo X",
 "garantia_meses": 12,
 "destaque": 1,
 "categoria_id": 1
}
```

---

### Atualizar produto

```
PUT /produtos/:id
```

---

### Deletar produto

```
DELETE /produtos/:id
```

---

### Buscar produtos por categoria

```
GET /produtos/categoria/:id
```

---

# 🗂️ Categorias

### Listar categorias

```
GET /categorias
```

---

### Buscar categoria por ID

```
GET /categorias/:id
```

---

### Criar categoria

```
POST /categorias
```

Exemplo:

```json
{
 "nome": "Eletrônicos",
 "descricao": "Produtos eletrônicos"
}
```

---

### Atualizar categoria

```
PUT /categorias/:id
```

---

### Deletar categoria

```
DELETE /categorias/:id
```

---

# ⚙️ Como executar o projeto

Clone o repositório:

```bash
git clone https://github.com/Eduardo10101/clean-architecture-api-nodejs.git
```

Entre na pasta:

```bash
cd clean-architecture-api-nodejs
```

Instale as dependências:

```bash
npm install
```

---

# 🔧 Configuração do ambiente

Crie um arquivo:

```
.env
```

Configure suas variáveis:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=seu_banco
```

---

# ▶️ Executando a aplicação

Execute:

```bash
npm start
```

Servidor iniciado:

```
Servidor rodando na porta 3000
```

---

# 🗄️ Banco de dados

A aplicação utiliza:

- MySQL
- mysql2/promise
- Connection Pool

A comunicação com o banco é realizada através da camada Repository, mantendo a separação entre lógica de negócio e persistência de dados.

---

# 🧠 Conceitos aplicados

Durante o desenvolvimento foram aplicados conceitos como:

- API REST
- Clean Architecture
- Separação de responsabilidades
- CRUD completo
- Repository Pattern
- Service Layer
- Middlewares
- Variáveis de ambiente
- Integração com banco relacional

---

# 🎯 Objetivo do projeto

Projeto desenvolvido com o objetivo de aplicar boas práticas de desenvolvimento backend, criando uma API organizada, escalável e preparada para manutenção.

---

# 👨‍💻 Autor

**Eduardo Lucas**

GitHub:

https://github.com/Eduardo10101
