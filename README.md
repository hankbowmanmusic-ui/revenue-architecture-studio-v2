# Stage7 Signals

Daily-use tracker for the leadership-transition / first-hire outreach routine.
Prospect scoring, sequence generation, and pipeline tracking in one place —
replaces the spreadsheet version.

Built with React + Vite + Tailwind. Data is stored in your browser's
localStorage — this is a single-user daily tool, not a shared database, so
there's no backend or login. If you clear browser data or switch devices,
you'll need to re-add signals (or ask Claude to give you an updated seed file
from the tracker spreadsheet).

## Run locally first

```bash
npm install
npm run dev
```

Opens at http://localhost:5173 — check it looks right before deploying.

```bash
npm run build
```

This is the same build Vercel will run. If it completes with no errors,
you're good to deploy.

## Deploy to Vercel

If you don't have the Vercel CLI yet:

```bash
npm install -g vercel
```

Then from this project's folder:

```bash
vercel login
vercel --prod
```

Follow the prompts — pick a project name (e.g. `stage7-signals`), accept the
defaults (Vite is auto-detected), and it'll give you a live URL when done.

To redeploy after future changes, just run `vercel --prod` again from this
folder.

## Using it day to day

1. **Dashboard** — every signal you're tracking, sorted by score by default.
   Click any row to see its drafted sequence.
2. **+ New signal** — when an alert fires, add the company here. Fill in the
   trigger, then check off which scoring criteria are confirmed. The tier
   badge updates live as you check boxes.
3. **Sequence view** — auto-generates the 4-step message sequence from the
   company/CEO/hook you entered. Copy buttons for each step.
4. **Reference tab** — the scoring rubric and tier thresholds, so you don't
   have to remember them.

## Notes on what's pre-loaded

Three signals are seeded on first load: DecisionHR, TestEquity, and Matlen
Silver — the three researched and drafted in the original session. If you'd
rather start empty, open `src/data/store.js` and clear the `SEED_PROSPECTS`
array before your first deploy.
