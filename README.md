# Weekly Review Studio

A Next.js dashboard for a fictional 12-week LifeOS cycle. Three weeks have reviews and daily observations, and the remaining weeks show planned goals. The project uses only fictional data.

## Walkthrough

1. Open the cycle overview and choose **Week 3** for a reviewed week.
2. Change the metric on the chart. Thursday's missing check-in stays blank and is excluded from the average.
3. Open **Week 4** to see planned goals. Invalid week addresses return 404.

## Development

With Node.js 24 and npm, use `npm ci` and `npm run dev`. GitHub Actions runs linting, TypeScript checks, unit tests, the production build and an HTTP smoke test. After a local build, `bash scripts/smoke.sh` runs the same route checks.

The Next.js pages read the fictional fixture on the server. The interactive rating chart runs in the browser and receives the selected week's check-ins as props.
A Next.js weekly review studio and release lab using fictional data.
