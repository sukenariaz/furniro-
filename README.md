# Furniro

A React (Vite) e-commerce frontend with a small Express-based auth API,
packaged as **one project** so it can live in one GitHub repo and deploy
as one Vercel project.

## Structure

```
furniro/
├── api/
│   └── index.js        # Express app: POST /api/auth/signup, /api/auth/login
├── data/
│   └── users.json       # JSON "database" (see limitation below)
├── public/
├── src/                  # unchanged Furniro frontend (components, pages, context...)
├── index.html
├── package.json          # single package.json for the whole project
├── vercel.json
└── README.md
```

There is no separate `backend/` folder or `package.json` — the API lives in
`api/index.js` and ships with the same project, same install, same deploy.

## How the API is wired up

`api/index.js` is a normal Express app with no `app.listen()`. Vercel (and
`vercel dev` locally) calls the exported app directly as the handler for
every request. `vercel.json` rewrites all `/api/*` requests to that one
function, so `/api/auth/signup` and `/api/auth/login` are both handled by
the same file, exactly like a normal Express server would route them.

The frontend's `AuthContext` (`src/context/AuthContext.jsx`) calls
`fetch("/api/auth/login")` / `fetch("/api/auth/signup")` — a relative,
same-origin path, so nothing hardcodes `localhost:4000` and nothing
changes between local dev and production.

## Local development

```bash
npm install
npm run dev
```

`npm run dev` runs `vercel dev`, which starts the Vite frontend **and**
the `/api` function together on one local URL — one command, one
terminal, matching production. The first time you run it, the Vercel CLI
will ask you to log in and link the project; just follow the prompts
(you don't need a paid plan for this).

If you only want to work on the UI and don't need the API, `npm run
dev:vite-only` starts a plain Vite dev server (faster, but `/api` calls
will fail since nothing is serving them).

## Deploying to Vercel

1. Push this folder to a single GitHub repo (e.g. `furniro`).
2. Import that repo in Vercel. It auto-detects Vite (`vercel.json` also
   pins `"framework": "vite"` explicitly) — no extra config needed.
3. Deploy. Both the frontend and `/api/auth/*` ship together.

## Auth API

**`POST /api/auth/signup`**
```json
{ "email": "user@gmail.com", "password": "123456" }
```
→ `201` with `{ success, message, user: { id, name, email } }`, or `409`
if the email is already registered.

**`POST /api/auth/login`**
```json
{ "email": "user@gmail.com", "password": "123456" }
```
→ `200` with `{ success, message, user: { id, name, email } }`, or `401`
on bad credentials.

Passwords are hashed with `bcryptjs` before being written to storage, and
the hash is never sent back to the client.

## ⚠️ Important limitation: JSON storage on Vercel

Per the assignment, this uses `data/users.json` instead of a database.
That's fine locally, but worth understanding for production:

Vercel's serverless functions run on a **read-only filesystem** except
for `/tmp`, and `/tmp` is **not shared or durable** — a cold start, a
redeploy, or Vercel scaling to a new instance all start with an empty
`/tmp`. There is no way to get permanently durable writes to a plain
JSON file on Vercel.

To keep the assignment's required architecture (no MongoDB) while still
being functional:
- **Locally**, the API reads/writes the real `data/users.json` in the
  repo, so accounts persist across runs.
- **On Vercel**, the API copies the committed `data/users.json` into
  `/tmp` the first time an instance handles a request, then reads/writes
  `/tmp`. Signup and login work for as long as that instance stays warm,
  but a fresh instance (which can happen at any time) resets to the
  committed seed file.

If you ever need signups to persist permanently in production, that
requires a real database or storage service (e.g. Vercel Postgres,
Vercel KV, Supabase) — swapping that in only means rewriting the
`readUsers`/`writeUsers` functions in `api/index.js`; nothing on the
frontend would need to change.
