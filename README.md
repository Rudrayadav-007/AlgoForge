# AlgoForge

An interactive coding practice and algorithm judge platform built with Next.js, Prisma, PostgreSQL, Clerk, and Judge0.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Database & ORM:** PostgreSQL + Prisma ORM (`@prisma/adapter-pg`)
- **Authentication:** Clerk (`@clerk/nextjs`)
- **Code Execution:** Judge0 (RapidAPI)
- **UI:** Tailwind CSS v4, shadcn/ui, Monaco Editor

## Environment Variables

Create a `.env` or `.env.local` file with:

```env
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_..."
CLERK_SECRET_KEY="sk_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
```

## Getting Started

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```
