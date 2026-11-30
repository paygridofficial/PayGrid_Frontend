# PayGrid Frontend

PayGrid helps online vendors get paid with certainty. It gives vendors a reliable way to collect and verify payments, track orders and payouts, and build trust with their customers. Payments are powered by [Kora](https://www.korahq.com).

This repository contains the web frontend.

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS
- npm

## Prerequisites

- Node.js 20 or newer (22 recommended)
- npm
- Git

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   git clone <repository-url>
   cd paygrid-frontend
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

   Then fill in the values (see [Environment variables](#environment-variables)).

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser. The page reloads as you edit files.

## Available scripts

| Command             | Description                            |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Start the development server           |
| `npm run build`     | Create a production build              |
| `npm run start`     | Run the production build               |
| `npm run lint`      | Check code with ESLint                 |
| `npm run typecheck` | Check TypeScript types (if configured) |
| `npm run format`    | Format code with Prettier (if set up)  |

## Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable                   | Description                         |
| -------------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of the PayGrid backend API |
| `NEXT_PUBLIC_APP_URL`      | Public URL of this frontend         |

Never commit `.env.local`. Only variables that start with `NEXT_PUBLIC_` are exposed to the browser. When you add a new variable, add it to `.env.example` too.

## Project structure

```
src/
  app/          Routes, layouts and pages (App Router)
  components/   Reusable UI components
  features/     Code that belongs to one feature (one folder per feature)
  hooks/        Shared React hooks
  lib/          Helpers and utilities
  types/        Shared TypeScript types
```

Keep code inside `src/features/<feature-name>/` while only that feature uses it, and move it to `components/` or `lib/` once two or more features need it.

## Working as a team

- Branch from `main` for each task, for example `feature/vendor-dashboard` or `fix/login-error`.
- Open a pull request and get a review from your teammate before merging.
- Run `npm run lint` before pushing.
- Agree on API response shapes with the backend early, and keep shared types in `src/types/`.

## Deployment

The app can be deployed to [Vercel](https://vercel.com/new) or any host that supports Next.js. Set the environment variables listed above in your hosting provider's settings before deploying. See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for details.

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Kora Developer Docs](https://developers.korapay.com)
