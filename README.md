# NatureGuard

NatureGuard is a web platform for organizing hiking and camping events around Istanbul.
Visitors browse upcoming and past events. Members book seats, pay through a test checkout,
share cars and choose meals for camping trips, and review events they attended. Organizers
create and manage their own events, and administrators oversee the platform.

Graduation project, Software Engineering, İstanbul Nişantaşı University (ESOF433, 2026-2027 Fall).
Team: Eslam Ashraf Elshazly (20222022513), Mostafa Tamer Rafik (20232022013). Advisor: Dr. Sibel Boran.

**Live site:** https://natureguard-web.vercel.app
**Live API:** https://natureguard-api.vercel.app (OpenAPI description in `backend/openapi.json`)

## Features

| Area | What it does |
| --- | --- |
| Accounts | Sign up, log in, password reset (Supabase Auth). Roles: participant, organizer, admin. Suspensions apply at once. |
| Events | Hiking (max 30) and camping (max 10). Draft → published → completed or cancelled. Search, filters, past events. |
| Booking | One seat per person, never overbooked even under many simultaneous requests (row lock in a transaction). Age 18+ and a complete profile required. |
| Payments | Test (mock) checkout: 30-minute seat hold, refunds 48h before the start, full refund if the organizer cancels. No real money, no card data. |
| Camping logistics | Drivers offer cars, the organizer seats passengers, participants choose meals, shared costs shown as estimates. Phone numbers only shared inside the same car. |
| Photos & reviews | Organizers and attendees upload photos (Supabase Storage). Attendees leave one review per completed event; admins can hide reviews. |
| Contact | The contact form and the newsletter form save to the database, with a limit per visitor. |
| Organizer pages | Create/edit/publish/cancel events, see participants, mark attendance, manage cars and meals. |

## Tech stack

| Part | Technology |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, React Hook Form |
| Backend | Node.js, Express 5, TypeScript, Zod validation, OpenAPI docs |
| Database | Supabase PostgreSQL with Drizzle ORM and SQL migrations |
| Auth & files | Supabase Auth (JWT verified by the API), Supabase Storage |
| Tests | Vitest + Supertest: 17 unit tests, 29 integration tests against the real database |
| Hosting | Vercel (frontend and API, Frankfurt region) |

## Project structure

```
.
├── src/                 Frontend (Next.js)
│   ├── app/             Pages: home, about, events, contact, login, bookings, organizer, checkout
│   ├── components/      UI components
│   └── lib/             API client, Supabase session helpers
├── public/Assets/       Images
├── backend/             API (Express)
│   ├── src/modules/     profiles, events, participations, payments, transport, meals, media, reviews, contact
│   ├── src/db/          Drizzle schema and database client
│   ├── drizzle/         SQL migrations
│   ├── scripts/         Seed data, OpenAPI export, test helpers
│   ├── tests/           Unit and integration tests
│   └── README.md        Backend details: rules, security, database
└── presentation/        Screenshots used in the presentation
```

## Running it on a computer

You need **Node.js 20.9 or newer**. The database and login service are already hosted on
Supabase, so nothing else has to be installed.

1. Install packages (once):

   ```bash
   npm install
   npm --prefix backend install
   ```

2. Create the settings files from the examples and fill in the values (the team keeps the real
   values; they are not in this repository on purpose):

   ```bash
   cp .env.example .env.local
   cp backend/.env.example backend/.env
   ```

3. Start the API and the site, each in its own terminal:

   ```bash
   npm --prefix backend run dev    # API on http://localhost:4000 (docs at /docs)
   npm run dev                     # site on http://localhost:3000
   ```

4. Open http://localhost:3000.

For a fast, production-like run use `npm run build` then `npm start` (and `npm --prefix backend run build`
then `npm --prefix backend start`).

## Tests

```bash
npm --prefix backend test                    # unit tests
npm --prefix backend run test:integration    # integration tests (needs backend/.env)
```

## Deploying

Both parts are on Vercel. To publish a new version:

```bash
cd backend && npm run build && npx vercel deploy --prod --yes && cd ..
npx vercel deploy --prod --yes
```

## Security notes

- Passwords, database credentials and API keys live only in `.env` files, which are excluded from git.
- The API connects to the database with a restricted role that can only read and write application data.
- Every protected request verifies the user's token and re-reads their role and status.
