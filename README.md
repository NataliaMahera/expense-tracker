# Expense Tracker

[![CI](https://github.com/NataliaMahera/expense-tracker/actions/workflows/ci.yml/badge.svg)](https://github.com/NataliaMahera/expense-tracker/actions/workflows/ci.yml)

A full-stack expense tracker: add, edit and delete expenses, and see monthly totals that Postgres aggregates for you.

**[Live demo](https://expense-tracker-iota-five-19.vercel.app)**

![Expense Tracker screenshot](docs/screenshot.png)

## Features

- Create, edit and delete expenses with instant server-side revalidation
- Monthly totals chart with 3, 6 and 12 month ranges
- Currency display in USD, EUR, PLN or UAH, remembered between visits
- Light and dark theme
- One Zod schema validates both the client form and the Server Action

## Stack

Next.js 15 (App Router, Server Actions) · React 19 · TypeScript · Prisma · Neon serverless Postgres · Tailwind CSS · Radix UI · React Hook Form · Zod · Recharts · Vitest

## How it works

- **Aggregation in the database.** Monthly totals come from one `date_trunc` + `SUM` query through `prisma.$queryRaw`, so the client never sums rows itself.
- **No API routes.** Mutations are Server Actions that validate input and call `revalidatePath('/')`, so the page re-renders with fresh data.
- **Serverless-friendly Postgres.** Prisma talks to Neon through `@prisma/adapter-neon` over WebSockets, which suits short-lived Vercel functions.

## Run locally

```bash
pnpm install
cp .env.example .env   # set DATABASE_URL to your Neon connection string
pnpm prisma migrate deploy
pnpm dev
```

Run the tests with `pnpm test`. CI runs lint, type-check and tests on every push.
