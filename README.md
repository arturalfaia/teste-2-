# teste-2-

Savanna OS MVP scaffold.

## Setup

1. Copy `.env.example` to `.env`
2. Run `npm install`
3. Run `npx prisma db push`
4. Run `npm run dev`

## Vercel

- Use a production database in Vercel, not `file:./dev.db`.
- Set `DATABASE_URL` as a Vercel environment variable.
- Choose Framework Preset: Vite.
- Set Output Directory: `dist`.
- Deploy the repo to Vercel; the project builds with `npm run build`.

