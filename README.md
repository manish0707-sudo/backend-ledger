# backend-ledger

Node.js/Express backend for ledger accounts and transactions.

Requires Node.js `>=20.19.0`.

## Required environment variables

Copy `.env.example` to `.env` for local development, then set real values:

- `MONGO_URI`
- `JWT_SECRET`
- `PORT` is optional locally; deployment platforms usually provide it automatically.

Email variables are optional. If they are not set, email notifications are skipped.

## Run locally

```sh
npm ci
npm run dev
```

## Deploy notes

- Build command: `npm ci`
- Start command: `npm start`
- Use a MongoDB deployment that supports transactions, such as MongoDB Atlas.
- Set `NODE_ENV=production` in production.
