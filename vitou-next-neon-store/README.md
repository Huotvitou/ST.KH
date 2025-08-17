# Vitou Neon Store (Next.js + Tailwind) — Vercel Ready

## Deploy (Vercel)
1. Create New Project → Import from GitHub (upload this folder to a repo) OR "Upload Project" in Vercel CLI/UI.
2. Framework: **Next.js**. No changes needed.
3. Build Command: `npm run build` • Output: `.next` (auto).
4. After deploy:
   - Home: `/`
   - Products: `/products`
   - Admin Login (UI only): `/login`

## Edit Telegram username
- Open `app/products/page.tsx` and change `TELEGRAM_USER`.

## Sample data
- `data/products.ts` — 20 items with image URLs (Unsplash).

## Dev
```bash
npm install
npm run dev
```
