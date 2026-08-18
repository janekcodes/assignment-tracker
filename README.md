# Assignment Tracker

A full-stack assignment tracker built with React, TanStack Start, Drizzle ORM, and PostgreSQL (Neon). Built for BCIT's COMP 3013 (Front-End Web Development with React.js).

**Live app:** https://assignment-tracker-production-ab80.up.railway.app/

## Features

- **Authentication** via Better Auth — email/password sign-up and login, plus "Continue with GitHub" social login
- **Protected dashboard** — only logged-in users can view or manage their assignments
- **Create assignments** with a title and due date
- **Edit assignments** — click the edit icon to pre-fill the form with the assignment's current title/date, update in place, and dirty-check so nothing is sent unless something actually changed
- **Delete assignments** with a single click
- **Urgency highlighting** — any assignment due within the next 24 hours is shown in red so it stands out in the list
- Landing page and app pages styled with basic CSS/Tailwind for a cleaner look

## Tech Stack

- **Frontend:** React
- **Framework:** TanStack Start (with TanStack Router file-based routing)
- **Database:** PostgreSQL, hosted on [Neon](https://neon.com)
- **ORM:** Drizzle
- **Auth:** [Better Auth](https://better-auth.com) (email/password + GitHub OAuth)
- **Icons:** react-icons
- **Deployment:** Railway

## Project Structure

Routes are grouped by access level:

```
src/routes/
├── _public/       # Landing page, login, register — visible to everyone
│   ├── index.tsx
│   ├── login.tsx
│   └── register.tsx
└── _auth/          # Protected routes — require an authenticated user
    ├── route.tsx    # Guards every route in this folder via beforeLoad
    └── dashboard.tsx
```

- The `_` prefix on a folder groups routes without adding a segment to the URL (e.g. `_auth/dashboard.tsx` → `/dashboard`, not `/auth/dashboard`).
- `_auth/route.tsx` runs a `beforeLoad` check on every route inside `_auth`, redirecting unauthenticated users away and attaching the current user to `context` so it's available in loaders.
- `login.tsx` and `register.tsx` each redirect an already-logged-in user to `/dashboard`.

Server-side logic for assignments lives in `src/lib/assignments.ts` (get, create, edit, delete).

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- A [Neon](https://neon.com) PostgreSQL database (or any Postgres instance)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with:

```bash
DATABASE_URL="your-neon-connection-string"
BETTER_AUTH_SECRET="a-32+-character-secret"
BETTER_AUTH_URL=http://localhost:3000
```

- `DATABASE_URL` — copy this from your Neon project dashboard
- `BETTER_AUTH_SECRET` — generate one at https://better-auth.com/docs/installation, or via:

  ```bash
  npx -y @better-auth/cli secret
  ```

- `BETTER_AUTH_URL` — leave as `http://localhost:3000` for local dev; update to your deployed URL in production

If you're enabling GitHub login, you'll also need to register an OAuth app on GitHub and add the resulting client ID/secret per the [Better Auth social login docs](https://better-auth.com).

### Database Setup

Push the Drizzle schema (defined in `schema.ts`) to your database:

```bash
npm run db:push
```

This creates the `assignments`, `user`, and related auth tables in your Neon database.

### Running Locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

## Deployment

Deployed on [Railway](https://railway.app), which builds via `vite build` and serves from `dist/client`. To deploy your own copy:

1. Push the repo to GitHub
2. Create a new Railway project from the repo
3. Add a PostgreSQL database (or point `DATABASE_URL` at your Neon instance) in the Railway **Variables** tab
4. Add `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` (set to your Railway domain) as well
5. Railway builds and deploys automatically on push

## Course Context

Built for BCIT's **COMP 3013 — Front-End Web Development with React.js**, as the term project covering full-stack development with a React metaframework (TanStack Start), authentication, database integration, and deployment.

**Author:** Janek Basi
