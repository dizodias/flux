# 🌌 Flux Finance

[![CI](https://github.com/dizodias/flux/actions/workflows/ci.yml/badge.svg)](https://github.com/dizodias/flux/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-fluxfinance--hazel.vercel.app-7c3aed)](https://fluxfinance-hazel.vercel.app)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

[🇧🇷 Leia em português](README.pt-BR.md)

> A full-stack personal finance app: track income and expenses, project recurring transactions and save toward goals, in your own currency and language.

## Features

- **Recurring transactions:** daily, weekly, biweekly, monthly or yearly entries are generated ahead of time, so the balance reflects what is coming, not only what already happened.
- **Goal vaults:** savings goals ("New car", "Trip") with progress bars and deposits.
- **Analytics:** pie and bar charts of income and expenses by category (Recharts).
- **Multi-currency:** amounts formatted for BRL, USD, EUR and GBP in the right locale.
- **English and Portuguese**, with preferences (language, theme, currency) saved to the account and applied on every device at login.

## Architecture

```text
client/  React 19 + Vite + TypeScript SPA  ──HTTP/JSON──▶  server/  Express + TypeScript REST API  ──▶  MongoDB Atlas
         Tailwind, Framer Motion, Recharts                          JWT auth, Zod validation, Helmet
         deployed on Vercel                                          deployed on Render
```

| Layer | Choice |
| --- | --- |
| Client | React 19, Vite, TypeScript, React Router, React Hook Form + Zod, Tailwind CSS, Framer Motion, Recharts |
| API | Node.js, Express, TypeScript |
| Data | MongoDB Atlas with Mongoose |
| Security | JWT (30-day sessions), bcrypt password hashing, Zod request validation, Helmet, CORS |
| Quality | ESLint, Vitest (client and API), GitHub Actions on every push |

Every API response uses the same envelope, `{ success, data, error }`, so the client handles success and failure in one place.

## Getting started

**Prerequisites:** Node.js 20+ and a MongoDB database (a free Atlas cluster works).

```bash
git clone https://github.com/dizodias/flux.git
cd flux
```

**API**

```bash
cd server
npm install
cp .env.example .env   # set MONGO_URI and JWT_SECRET
npm run dev            # http://localhost:5000
```

**Client** (in a second terminal)

```bash
cd client
npm install
cp .env.example .env   # VITE_API_URL, defaults to http://localhost:5000/api
npm run dev            # http://localhost:5173
```

## Tests

```bash
cd server && npm test   # auth middleware, JWT, response envelope
cd client && npm test   # currency and date formatting
```

CI runs lint, tests and the production build for both apps on every push.

## License

MIT © 2026 [Lucas Geisler Dias](https://dizodias.com). See [LICENSE](LICENSE).
