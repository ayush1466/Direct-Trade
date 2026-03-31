# DirectTrade

DirectTrade is a responsive React landing page for a B2B commerce platform that helps small retailers buy directly from brands and manufacturers. It is built as a polished GitHub-ready frontend with a waitlist form powered by Supabase and an AI chat widget powered by Groq.

## What this project includes

- A modern one-page marketing site for the DirectTrade product
- Product storytelling sections for problem, features, audience, testimonials, and CTA
- Role-based retailer and brand dashboards behind Supabase authentication
- A waitlist form that stores submissions in Supabase
- A chat widget for answering product, pricing, and onboarding questions
- A demo-friendly fallback mode when Supabase is not configured

## Tech stack

- React 19
- Vite 8
- Tailwind CSS 3
- Supabase
- Groq API
- Lucide React
- ESLint

## Project structure

```text
src/
  components/   Reusable UI pieces like buttons and chat widget
  hooks/        View and animation helpers
  lib/          Supabase client setup
  sections/     Landing page sections
  assets/       Static assets
```

## Getting started

### Prerequisites

- Node.js 20+ recommended
- npm

### Install and run

```bash
npm install
```

Create a `.env` file in the project root and copy the values from `.env.example`.

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key-here
VITE_GROQ_API_KEY=your_groq_key
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Optional | Enables real waitlist submissions and dashboard auth |
| `VITE_SUPABASE_ANON_KEY` | Optional | Enables real waitlist submissions and dashboard auth |
| `VITE_GROQ_API_KEY` | Optional | Enables the AI chat widget |

### Current fallback behavior

- If Supabase variables are missing, the CTA form runs in demo mode and dashboard auth uses a local mock session.
- If the Groq key is missing, the website still loads, but the chat widget will show a missing key error.

## Supabase setup

Create a Supabase project, open the SQL Editor, and run:

```sql
create table waitlist (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  role text default 'retailer',
  created_at timestamptz default now()
);

alter table waitlist enable row level security;

create policy "Allow anon insert"
  on waitlist
  for insert
  to anon
  with check (true);
```

Then copy your project URL and anon key from `Project Settings -> API` into `.env`.

## Supabase auth setup

To enable sign-in for `/dashboard`:

1. Open `Authentication -> Providers -> Email` in Supabase.
2. Enable the Email provider.
3. Turn on email/password sign-in.
4. Optional for faster testing: disable email confirmation, or keep it enabled and verify users before sign-in.

The dashboard stores these values in Supabase Auth user metadata:

- `store_name`
- `role` (`retailer` or `brand`)

## Deployment

This project can be deployed to platforms like Vercel or Netlify.

- Build command: `npm run build`
- Output directory: `dist`
- Add the same environment variables in your hosting dashboard

## Important note about API keys

`VITE_` environment variables are exposed to the browser at build time. The Supabase anon key is designed for public client use, but a Groq API key should not be exposed in a production frontend.

If you want to ship the chat widget publicly, move the Groq request to a backend or serverless function and call that from the client instead.

## Why this README works well for GitHub

- Explains what the project is in one quick scan
- Shows exactly how to run it locally
- Documents the required environment variables
- Includes deployment-ready notes for reviewers and recruiters
