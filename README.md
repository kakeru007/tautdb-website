# TautDB — landing page

Astro static site, bilingual: `/` (Indonesian) and `/en/` (English).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

- Copy for both languages: `src/i18n.ts` (version, repo URL, all text)
- Sections: `src/components/*.astro`, assembled in `Landing.astro`
- Styles: `src/styles/global.css` (color & font tokens at the top)
- Animations: `src/scripts/motion.ts` (scroll reveal, pipeline rail, count-up, transfer simulation); all respect `prefers-reduced-motion`
- Hosted on Vercel at https://tautdb.vercel.app (project `tautdb`, Git integration: every push to `main` deploys to production, other branches get preview URLs). For a custom domain, add it in Vercel and update `site` in `astro.config.mjs`.
- Benchmark numbers come from `tautdb/README.md` (50,000 rows); update `Bench.astro` when they change.
