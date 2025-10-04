
# Mass Monster — Next.js (Vercel ready)

Mobile-first, light-only training & nutrition web app for iPhone 16 Pro.
- Machine / Free-Weights variants per exercise
- Variant-linked coaching videos
- Auto-saved weights (localStorage)
- Per-exercise rest timer

## Local dev
```bash
pnpm i   # or: npm i  |  yarn
pnpm dev # or: npm run dev | yarn dev
```

## One-time Git init
```bash
git init
git add -A
git commit -m "feat: mass-monster initial"
# create a repo on GitHub named mass-monster (or any name) and then:
git branch -M main
git remote add origin https://github.com/<you>/mass-monster.git
git push -u origin main
```

## Deploy on Vercel
- Go to https://vercel.com/new, import your GitHub repo
- Framework preset: **Next.js**
- Build command: `next build` (default)
- Output: `.vercel/output` (auto, default) / or Next.js default
- Click **Deploy**

## Notes
- This project includes minimal UI components (Tabs/Accordion/Card/Input) shimmed under `components/ui/*` to avoid external UI kits. Tailwind is configured.
- All exercise weights persist in browser storage only (no backend).
