# TautDB — landing page

Astro static site, bilingual: `/` (Indonesian) and `/en/` (English).

```bash
npm install
npm run dev       # http://localhost:4321/tautdb-website/
npm run build     # output in dist/, ready for GitHub Pages / Netlify / Cloudflare Pages
```

- Copy for both languages: `src/i18n.ts` (version, repo URL, all text)
- Sections: `src/components/*.astro`, assembled in `Landing.astro`
- Styles: `src/styles/global.css` (color & font tokens at the top)
- Animations: `src/scripts/motion.ts` (scroll reveal, pipeline rail, count-up, transfer simulation); all respect `prefers-reduced-motion`
- Deployed to GitHub Pages at https://kakeru007.github.io/tautdb-website/ by `.github/workflows/deploy.yml` on every push to `main`. If you move to a custom domain, change `site` and remove `base` in `astro.config.mjs`.
- Benchmark numbers come from `tautdb/README.md` (50,000 rows); update `Bench.astro` when they change.
