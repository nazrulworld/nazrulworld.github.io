# nazrulworld.github.io

Source of <https://nazrul.dk>, my personal site, built with [Astro](https://astro.build) and deployed to
GitHub Pages by `.github/workflows/deploy.yml` on every push to `main` (and weekly, to refresh live stats).

Project sites are served from their own repositories under this domain, for example
<https://nazrul.dk/fhir-validation-service/>.

## Editing content

Profile details, projects, expertise, standards and stack live in `src/data/profile.ts`; page layout and section framing live in `src/pages/index.astro` and `src/components/`. GitHub stars and PyPI downloads are fetched at build time (`src/lib/stats.ts`) with fallbacks, so builds never fail on rate limits or timeouts.

## Local development

```sh
nvm use          # Node 22, see .nvmrc
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
