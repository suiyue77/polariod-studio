# Current development direction

CI mode: `DEPLOY_ONLY`.

Static Astro site with Tailwind CSS and TypeScript. Vercel Hobby; GitHub main is the production source; vercel.json specifies npm ci, npm run build and dist. Source and hosting ownership belong to suiyue77; authorized collaborators may work through GitHub.

Local validation: `npm ci`, `npm run build`, `npm run check:reader`, and `npm run test:render` for responsive changes in the [three primary device profiles](WEBSITE_PASSPORT.md). The first three commands validate installed dependencies, static output and the reader contract. Hosted deployment and real browser evidence are separate. Keep all paid features and new service dependencies opt-in.

## Recurring engineering and performance review

Every **30 calendar days**, review current reliability, duplicated work, loading and interaction performance, media transfer, and build/maintenance costs; every **90 days**, deepen the review with representative user journeys and comparable measurements. Investigate confirmed regressions promptly. Implement only evidence-backed improvements; preserve content accuracy, accessibility, privacy, existing tests and release gates. Record measured results (or a justified no-change outcome) and next review date separately from delivered changes. Do not force code changes, new dependencies, hosted builds or deployments merely to satisfy the cadence.
