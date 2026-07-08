# 📊 Crypto Dashboard Frontend

Frontend da aplicação **Crypto Dashboard**, desenvolvido em **Angular**, responsável pela visualização e análise de dados do mercado de criptomoedas através de um dashboard interativo.

O objetivo do projeto é fornecer uma visão consolidada do mercado, permitindo que investidores acompanhem indicadores relevantes para tomada de decisão, sem consumir diretamente APIs externas.

> **Este projeto consome exclusivamente a API desenvolvida no backend**, responsável por aplicar cache, regras de negócio e integração com a CoinGecko API.

---

# Preview

> Adicione aqui uma imagem ou GIF do dashboard.

```
/assets/dashboard-preview.png
```

---

# Objetivo

Grande parte das aplicações de criptomoedas apresenta apenas o preço dos ativos.

Este projeto busca fornecer mais contexto ao usuário através de indicadores de mercado como:

- Market Cap Global
- Volume negociado nas últimas 24 horas
- Dominância de Bitcoin e Ethereum
- Histórico de preços
- Maiores altas e quedas
- Ativos em tendência de busca
- Visualização simplificada do mercado

O frontend foi desenvolvido priorizando:

- experiência do usuário (UX)
- interface moderna (UI)
- desempenho
- componentização
- fácil manutenção

---

# Tecnologias utilizadas

- Angular
- TypeScript
- RxJS
- SCSS
- Angular Router
- HttpClient
- SVG (gráficos)
- Standalone Components

---

# Arquitetura

A aplicação foi organizada utilizando uma arquitetura baseada em componentes e serviços.

```
src
│
├── components
│
├── pages
│
├── services
│
├── interfaces
│
├── assets
│
└── app.routes.ts
```

A comunicação com o backend é centralizada através do serviço:

```
CryptoService
```

responsável por consumir todos os endpoints da API.

---

# Funcionalidades

## Dashboard

Exibe informações consolidadas sobre o mercado.

### Mercado Global

- Market Cap
- Volume 24h
- Dominância BTC
- Dominância ETH

---

### Histórico do Bitcoin

Gráfico SVG desenvolvido manualmente utilizando os dados históricos retornados pela API.

Permite visualizar:

- tendência
- direção do mercado
- comportamento do preço

---

### Top Movers

Lista das moedas com maiores:

- altas
- quedas

nas últimas 24 horas.

---

### Trending

Lista das criptomoedas mais pesquisadas na CoinGecko.

Este indicador representa interesse da comunidade e **não deve ser interpretado como recomendação de investimento**.

---

# Comunicação com a API

O frontend não realiza chamadas diretamente para a CoinGecko.

Toda comunicação acontece através da API desenvolvida no backend.

Fluxo:

```
Angular

↓

Crypto API (Node.js)

↓

CoinGecko API
```

Essa abordagem permite:

- cache
- desacoplamento
- segurança
- regras de negócio centralizadas

---

# Consumo de dados

Durante a inicialização do dashboard são realizadas chamadas concorrentes utilizando **forkJoin**.

Endpoints utilizados:

```
GET /market/global

GET /market/top-movers

GET /market/trending

GET /coins/:id/chart
```

Caso algum endpoint falhe, os demais continuam funcionando normalmente.

---

# Interface

O projeto foi desenvolvido utilizando um tema escuro inspirado em plataformas financeiras.

Características:

- Layout responsivo
- Grid 2x2
- Cards informativos
- Gráficos SVG
- Feedback visual para carregamento
- Tratamento de erros de comunicação
- Componentização

---

# Instalação

Clone o projeto

```bash
git clone https://github.com/seu-usuario/crypto-dashboard-frontend.git
```

Entre na pasta

```bash
cd crypto-dashboard-frontend
```

Instale as dependências

```bash
npm install
```

Execute

```bash
ng serve
```

Aplicação disponível em

```
http://localhost:4200
```

---

# Backend

Este projeto depende da API desenvolvida separadamente.

Repositório:

```
https://github.com/seu-usuario/crypto-dashboard-backend
```

---

# Próximas funcionalidades

- Login
- Cadastro de usuários
- Portfólio personalizado
- Comparação entre ativos
- Indicadores técnicos
- Alertas de preço
- Favoritos
- Histórico do portfólio
- Dashboard personalizável

---

# Aprendizados

Este projeto foi desenvolvido com foco em estudar conceitos de:

- Arquitetura Frontend
- Componentização
- Comunicação entre sistemas
- Integração com APIs REST
- UX/UI
- Performance
- RxJS
- TypeScript
- Angular Standalone
- Engenharia de Software

---

# Autor

João Gabriel Jesus Cunha

LinkedIn:

```
https://linkedin.com/in/seu-linkedin
```

GitHub:

```
https://github.com/seu-github
```

---