# Guia da Estética App

[![CI](https://github.com/HenriqueMAlves/guia-da-estetica-app/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/HenriqueMAlves/guia-da-estetica-app/actions/workflows/ci.yml)

Web app for Guia da Estética, a fitness tracker that keeps workouts, diet and body measurements in one place.

Plan your training week, build diets meal by meal, log your measurements and follow your progress on a dashboard. The data comes from [guia-da-estetica-api](https://github.com/HenriqueMAlves/guia-da-estetica-api), which must be running for the app to work.

## Features

- **Dashboard:** current weight, body fat, BMI and training days, plus a summary of your workouts, diet and progress.
- **Workouts:** training sheets by weekday, with sets, reps, rest time and notes for each exercise.
- **Diet:** diets with a surplus, deficit or maintenance goal, split into meals and foods with calories and macros.
- **Measurements:** history with charts, 7-day averages and estimated body fat.
- **Languages:** Portuguese (default), English and Spanish.
- **Themes:** light and dark.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) and React 19
- TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/)
- [Zod](https://zod.dev/) for validation
- ESLint and Prettier

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 24 and npm
- The [API](https://github.com/HenriqueMAlves/guia-da-estetica-api#getting-started) running at <http://localhost:3000>

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/HenriqueMAlves/guia-da-estetica-app.git
   cd guia-da-estetica-app
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

3. Install the dependencies:

   ```bash
   npm ci
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

The app runs at <http://localhost:3001>.

### Logging in

The app has no sign-up page yet, so create your first user through the API. See [First requests](https://github.com/HenriqueMAlves/guia-da-estetica-api#first-requests) in the API README.

## Environment variables

| Variable | Description | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | API base URL | `http://localhost:3000` |

The value is set at build time, so build the app again after changing it.

## Project structure

```text
src/
├── app/             # Pages, each with its components and server actions
│   └── api/         # Functions that call the API, plus the logout route
├── components/      # Shared components
│   └── ui/          # Base components from shadcn/ui
├── i18n/            # Languages and translations
├── lib/             # API client, session and helpers
├── schema/          # Types and validation schemas
└── proxy.ts         # Redirects based on the login status
```

In `src/app/api`, the `service.ts` files hold regular functions. Only files named `route.ts` become public endpoints.

After login, the access token is stored in an HTTP-only cookie. Pages and server actions read it on the server to call the API.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3001 |
| `npm run build` | Build for production |
| `npm run start` | Run the production build on port 3000 |
| `npm run lint` | Run the linter |
| `npm run format` | Format the code with Prettier |
| `npm run format:check` | Check the formatting without changing files |

The API also uses port 3000 by default. To run the production build next to it, use `npm run start -- -p 3001`.

## Continuous integration

GitHub Actions runs the linter and the production build on every pull request and on pushes to `develop` and `main`.
