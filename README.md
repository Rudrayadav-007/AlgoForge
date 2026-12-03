# AlgoForge

A full-stack interactive coding practice and online judge platform built with **Next.js 16**, **Prisma**, **PostgreSQL**, **Clerk**, **Monaco Editor**, and **Judge0**.

**Live Demo:** [https://algo-forge-rudra-yadavs-projects-4841ec79.vercel.app](https://algo-forge-rudra-yadavs-projects-4841ec79.vercel.app)

## Features

- **Curated DSA Problem Library:** Classic Easy and Medium problems (including *Two Sum*, *Valid Palindrome*, *Valid Parentheses*, *Climbing Stairs*, *Best Time to Buy and Sell Stock*, *Maximum Subarray*, *Longest Substring Without Repeating Characters*, and *Container With Most Water*) with constraints, hints, editorials, and multi-language examples.
- **Multi-Language Code Editor & Judge:** Built-in Monaco Editor with starter templates and automated test-case evaluation for **JavaScript**, **Python**, and **Java** via Judge0.
- **Playlists & Profile Analytics:** Create custom problem playlists, track solved problems, and inspect detailed per-test-case submission history (status, runtime, memory).
- **Role-Based Admin Studio (`/create-problem`):** Admins can author new challenges and validate reference solutions directly against test cases via Judge0 before saving to PostgreSQL.
- **Authentication & Dark/Light Mode:** Clerk sign-in/sign-up flows with route protection and theme switching.
- **About Page (`/about`):** Dedicated overview of the platform architecture and creator credits.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript & React 19
- **Styling & UI:** Tailwind CSS v4, shadcn/ui, Lucide Icons, Monaco Editor
- **Database & ORM:** PostgreSQL (Supabase) + Prisma ORM v7 (`@prisma/adapter-pg`)
- **Authentication:** Clerk (`@clerk/nextjs`)
- **Code Execution:** Judge0 (RapidAPI)
- **Deployment:** Vercel

## Environment Variables

Create a `.env` or `.env.local` file in the project root:

```env
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_..."
CLERK_SECRET_KEY="sk_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
```

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma Client & apply database migrations
npx prisma generate
npx prisma migrate deploy

# 3. Start the development server
npm run dev
```

### Seeded Classic DSA Problems

Starter problem definitions live in [`prisma/seed-problems.ts`](prisma/seed-problems.ts) and include 8 classic Easy-to-Medium problems with test cases, multi-language starter snippets, and reference solutions.

### Admin Access (`/create-problem`)

New users default to `USER` in the `User` table. To grant a user admin access for creating problems, update their `role` to `'ADMIN'` in PostgreSQL (`public."User"`).

## Production Build

```bash
npm run build
npm run start
```

## Author

Made by **Rudra Yadav** — [GitHub (@Rudrayadav-007)](https://github.com/Rudrayadav-007)
