# Affiliate Show Off

A personal web app for managing your affiliate product links and sharing them on a beautiful public homepage — think *Linktree meets a modern SaaS dashboard*.

It is a **single-owner** app: you sign in to manage links from a private dashboard, and anyone can browse every link you've added on the public homepage at `/`.

Built with Next.js 16 App Router, Supabase, and an "Emerald Luxury" dark-mode design system (glassmorphism, Framer Motion animations, Sonner toasts).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui (@base-ui) |
| Database & Auth | Supabase (PostgreSQL + Auth) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Notifications | Sonner |
| Testing | Vitest |

---

## Prerequisites

- **Node.js** 18 or later
- A **Supabase** project (free tier is fine): [supabase.com](https://supabase.com)

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

Go to [app.supabase.com](https://app.supabase.com), create a new project, and note your **Project URL** and **anon public key** from *Settings → API*.

### 3. Run the database schema

In the Supabase dashboard, open **SQL Editor** and paste the entire contents of [`supabase/schema.sql`](./supabase/schema.sql), then click **Run**.

This creates the four tables (`profiles`, `affiliate_links`, `click_logs`, `profile_visits`), an auto-profile trigger (creates a profile row for every new sign-up), and all Row Level Security policies.

### 4. Enable the Email auth provider

In the Supabase dashboard, go to **Authentication → Providers** and make sure **Email** is enabled.

### 5. Add the password-reset redirect URL

In the Supabase dashboard, go to **Authentication → URL Configuration** and add the following to the **Redirect URLs** allow-list:

```
http://localhost:3000/reset-password
```

When deploying to production, add your production URL as well (e.g. `https://your-domain.com/reset-password`).

### 6. Configure environment variables

Copy the example file and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Open `.env.local` and set:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 7. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — this is the **public homepage**, showing the owner's affiliate links (empty until links are added). Go to [`/register`](http://localhost:3000/register) to create the owner account, then [`/login`](http://localhost:3000/login) to sign in and manage links from the dashboard.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server at `http://localhost:3000` |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server (after build) |
| `npm test` | Run unit tests with Vitest |

---

## Features

### Public homepage (`/`)

- Shows the owner's affiliate links as premium image cards — open to anyone, no login required.
- Visitor search by product title.
- Tapping a card opens the affiliate (e.g. Shopee) product in a new tab.

### Owner dashboard (sign in at `/login`)

- Full authentication — register, login, logout, forgot/reset password.
- Dashboard with stats, quick actions, and recent links.
- Affiliate link CRUD — add, edit, delete, copy, search, filter, sort.
- Collapsible sidebar + topbar shell with user avatar menu.
- Skeleton loading states, Framer Motion animations, Sonner toasts.

---

## Not built

The following are **not** part of the current build:

- Click tracking and profile-visit tracking — the `click_logs` and `profile_visits` tables exist in the schema but are unused.
- Analytics page with charts (the `/analytics` route is a "coming soon" stub).
- Metadata auto-fill (title/image from a URL) and image uploads — links use image URLs only.
- Multi-user public pages and custom usernames — this is a single-owner app.
