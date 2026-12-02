# Portfólio — Lucas Carvalho

Projeto didático para estudar Docker Compose com três serviços:
- **frontend**: HTML, CSS e JavaScript servido pelo Nginx;
- **backend**: API REST em Node.js + Express;
- **database**: PostgreSQL.

A página tem uma apresentação interativa, filtro de habilidades, botão de tema, formulário de contato de demonstração e uma lista de mensagens recebidas persistida no banco.

## Estrutura

```text
lucas-carvalho-portfolio/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── README.md
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── backend/
    ├── Dockerfile
    ├── package.json
    ├── src/
    │   ├── server.js
    │   └── db.js
    └── sql/
        └── init.sql
```

## Como testar

1. Copie `.env.example` para `.env` e ajuste os valores se quiser.
2. Na pasta do projeto, execute `docker compose up --build`.
3. Acesse `http://localhost:8080`.
4. API: `http://localhost:3000/api/health` (se a porta estiver publicada).
5. Para parar: `docker compose down`.
6. Para apagar também os dados do PostgreSQL: `docker compose down -v`.

> O arquivo Compose está incluído como material de estudo; você faz a subida localmente. Não use as credenciais de exemplo em produção.

## O que estudar

- `depends_on` com `healthcheck`;
- rede interna entre containers (`backend` acessa o banco pelo hostname `db`);
- variáveis de ambiente;
- volume persistente do PostgreSQL;
- proxy reverso do Nginx para `/api`;
- endpoints REST e consultas parametrizadas;
- validação básica de formulário e tratamento de erros.

## Endpoints

- `GET /api/health` — estado da API e do banco;
- `GET /api/messages` — lista mensagens recentes;
- `POST /api/messages` — salva uma mensagem no banco.

O formulário é uma demonstração local. Não há envio real de e-mail nem autenticação.
