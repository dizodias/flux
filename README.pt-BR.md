# 🌌 Flux Finance

[![CI](https://github.com/dizodias/flux/actions/workflows/ci.yml/badge.svg)](https://github.com/dizodias/flux/actions/workflows/ci.yml)
[![Demo](https://img.shields.io/badge/Demo-fluxfinance--hazel.vercel.app-7c3aed)](https://fluxfinance-hazel.vercel.app)

[🇺🇸 Read in English](README.md)

> App full stack de finanças pessoais: controle entradas e saídas, lance transações recorrentes e guarde dinheiro para metas, na sua moeda e no seu idioma.

## Funcionalidades

- **Transações recorrentes:** lançamentos diários, semanais, quinzenais, mensais ou anuais são gerados com antecedência, então o saldo mostra o que vem pela frente, não só o que já aconteceu.
- **Cofres de metas:** objetivos de poupança ("Carro novo", "Viagem") com barra de progresso e depósitos.
- **Gráficos:** pizza e barras de entradas e saídas por categoria (Recharts).
- **Várias moedas:** valores formatados em BRL, USD, EUR e GBP no padrão de cada país.
- **Português e inglês**, com as preferências (idioma, tema, moeda) salvas na conta e aplicadas em qualquer dispositivo no login.

## Arquitetura

```text
client/  SPA React 19 + Vite + TypeScript  ──HTTP/JSON──▶  server/  API REST Express + TypeScript  ──▶  MongoDB Atlas
         Tailwind, Framer Motion, Recharts                          JWT, validação com Zod, Helmet
         publicado na Vercel                                         publicado no Render
```

| Camada | Escolha |
| --- | --- |
| Cliente | React 19, Vite, TypeScript, React Router, React Hook Form + Zod, Tailwind CSS, Framer Motion, Recharts |
| API | Node.js, Express, TypeScript |
| Dados | MongoDB Atlas com Mongoose |
| Segurança | JWT (sessão de 30 dias), senha com bcrypt, validação com Zod, Helmet, CORS |
| Qualidade | ESLint, Vitest (cliente e API) e GitHub Actions a cada push |

Todas as respostas da API seguem o mesmo formato, `{ success, data, error }`, então o cliente trata sucesso e erro num só lugar.

## Como rodar

**Pré-requisitos:** Node.js 20+ e um banco MongoDB (um cluster gratuito do Atlas serve).

```bash
git clone https://github.com/dizodias/flux.git
cd flux
```

**API**

```bash
cd server
npm install
cp .env.example .env   # defina MONGO_URI e JWT_SECRET
npm run dev            # http://localhost:5000
```

**Cliente** (em outro terminal)

```bash
cd client
npm install
cp .env.example .env   # VITE_API_URL, padrão http://localhost:5000/api
npm run dev            # http://localhost:5173
```

## Testes

```bash
cd server && npm test   # middleware de autenticação, JWT, formato de resposta
cd client && npm test   # formatação de moeda e data
```

O CI roda lint, testes e o build de produção dos dois apps a cada push.

## Licença

MIT © 2026 [Lucas Geisler Dias](https://dizodias.com). Veja [LICENSE](LICENSE).
