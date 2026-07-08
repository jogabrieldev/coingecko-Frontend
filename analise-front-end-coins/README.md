# 📊 CoinGecko Frontend

Frontend da aplicação **CoinGecko Dashboard**, desenvolvido em **Angular**, responsável por consumir uma API própria e apresentar informações do mercado de criptomoedas de forma simples e organizada.

O projeto faz parte de um estudo de arquitetura Full Stack, onde toda comunicação com a CoinGecko é realizada pelo backend, deixando o frontend responsável apenas pela apresentação dos dados.

---

# Preview

> Em desenvolvimento.

---

# Objetivo

Este projeto tem como objetivo construir um dashboard para visualização de dados do mercado de criptomoedas utilizando Angular.

A proposta é aplicar boas práticas de desenvolvimento frontend, como:

- Componentização
- Organização por páginas e serviços
- Consumo de APIs REST
- Arquitetura escalável
- Separação entre frontend e backend

---

# Tecnologias utilizadas

- Angular
- TypeScript
- SCSS
- Angular Router
- HttpClient
- RxJS
- Standalone Components

---

# Estrutura do projeto

```
src
│
├── app
│   ├── pages
│   │   ├── dashboard
│   │   └── home
│   │
│   ├── services
│   │   └── crypto.service.ts
│   │
│   ├── app.component.*
│   ├── app.routes.ts
│   └── app.config.ts
│
├── styles.scss
├── main.ts
└── index.html
```

---

# Arquitetura

O projeto utiliza uma organização simples baseada em:

- **Pages** para telas da aplicação
- **Services** para comunicação com a API
- **Standalone Components** do Angular

Toda comunicação HTTP é centralizada no:

```
CryptoService
```

facilitando manutenção e reutilização do código.

---

# Funcionalidades atuais

Atualmente o projeto possui:

- Estrutura inicial do Dashboard
- Configuração de rotas
- Serviço para consumo da API
- Organização em páginas
- Estilização utilizando SCSS

---

# Comunicação com a API

O frontend não realiza chamadas diretamente para a CoinGecko.

Fluxo da aplicação:

```
Angular

↓

API Node.js

↓

CoinGecko API
```

Essa arquitetura permite:

- Centralização das regras de negócio
- Cache no backend
- Maior segurança
- Facilidade de manutenção

---

# Instalação

Clone o projeto

```bash
git clone https://github.com/jogabrieldev/coingecko-Frontend
```

Entre na pasta

```bash
cd coingecko-frontend
```

Instale as dependências

```bash
npm install
```

Execute a aplicação

```bash
ng serve
```

A aplicação estará disponível em:

```
http://localhost:4200
```

---

# Backend

Este frontend depende da API desenvolvida separadamente.

Ela é responsável por:

- Consumir a CoinGecko API
- Aplicar cache
- Disponibilizar endpoints para o frontend

---

# Roadmap

Funcionalidades planejadas:

- Dashboard completo
- Dados globais do mercado
- Lista de criptomoedas
- Pesquisa por moedas
- Histórico de preços
- Gráficos
- Top Movers
- Trending Coins
- Tema responsivo
- Melhorias de UX/UI

---

# Aprendizados

Este projeto tem como foco o estudo de:

- Angular
- TypeScript
- Componentização
- Arquitetura Frontend
- Consumo de APIs REST
- RxJS
- Organização de projetos
- Desenvolvimento Full Stack

---