# Ujjwal Ahlawat Portfolio

Modern, production-ready Next.js portfolio optimized for remote software engineering opportunities.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS + shadcn-style UI primitives
- Framer Motion animations

## Run locally
```bash
npm install
npm run dev
```

## Environment variables
```bash
GITHUB_TOKEN=optional_personal_access_token
```

## Deploy on Vercel
1. Push repository to GitHub.
2. Import project in Vercel.
3. Set `GITHUB_TOKEN` in project env vars (optional but recommended to avoid API limits).
4. Deploy using default Next.js settings.

## Structure
- `app/`: routes, metadata, API handlers
- `components/sections/`: page sections
- `components/ui/`: reusable UI primitives
- `lib/`: data and utility helpers
