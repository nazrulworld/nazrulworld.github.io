# nazrulworld.github.io

Source of <https://nazrul.dk>, my personal site, built with [Astro](https://astro.build) and deployed to
GitHub Pages by `.github/workflows/deploy.yml` on every push to `main` (and weekly, to refresh live stats).

Project sites are served from their own repositories under this domain, for example
<https://nazrul.dk/fhir-validation-service/>.

## Editing content

All text, projects and expertise live in `src/data/profile.ts`. GitHub stars and PyPI downloads are fetched
at build time (`src/lib/stats.ts`) with fallbacks, so builds never fail on rate limits.

## Local development

```sh
nvm use          # Node 22, see .nvmrc
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
