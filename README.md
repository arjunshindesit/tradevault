# TradeVault

TradeVault is a cloud-first multi-user trading journal built with React, TypeScript, Vite and Supabase. The legacy single-file UI was retained as `legacy-index.html` for reference, while the production implementation uses Supabase Auth, PostgreSQL and RLS instead of localStorage.

## Features
- Supabase email/password authentication and persistent sessions
- PostgreSQL trades with owner/private/group authorization
- RLS policies for user and group data
- Private trade image bucket architecture with signed URLs
- Dashboard, journal, analytics foundation and responsive mobile UI
- CSV export foundation
- PWA manifest/service worker
- Group, invitation, notification and settings schema

## Run
```bash
npm install
npm run dev
npm run build
```

Copy `.env.example` to your environment and configure the Supabase publishable key. Never put a service-role key in Vite client variables.

## Production
Deploy `dist/` to Vercel, Netlify or Cloudflare Pages and configure SPA fallback plus Supabase Auth redirect URLs.
