# RHRentalApp

Landing page for RHRentalApp — fee-free rent, built-in screening, and two-way ratings.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

- `src/app/page.tsx` — the page, assembled from sections
- `src/components/landing/` — one component per section (hero, marquee, pillars, journey, ratings demo, renters/landlords, waitlist, footer)
- `src/app/globals.css` — brand colors (`@theme`) and all animations
- `src/app/actions/waitlist.ts` — waitlist form handler

## Notes

- **Accent color:** change `--color-lime` in `globals.css` (design alternates: `#7CF5D2`, `#FFC93C`, `#B9A6FF`).
- **Waitlist sign-ups** are saved to `data/waitlist.jsonl` for local use only. Connect a real database or email service before deploying.
- **[LAUNCH CITY]** in the waitlist section is a placeholder to replace.
