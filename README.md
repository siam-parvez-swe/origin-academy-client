# Origin Academy: Client

Next.js (App Router, TypeScript) frontend with Better Auth client.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The server must also be running.

## Environment variables

| Name | Description |
| --- | --- |
| `API_URL` | Backend URL, default `http://localhost:5000`. `/api/*` requests are forwarded there. |

## Scripts

`npm run dev`, `npm run build`, `npm start`, `npm run typecheck`

## Structure

- `src/app`: pages (home, login, register, courses, dashboard, admin)
- `src/components`: shared UI
- `src/lib/api.ts`: API and auth helpers
- `public`: logo and images

## Deploy (Vercel)

Set the root directory to `client` and add `API_URL`.