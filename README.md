# Changesets Versioning

## Features

- `.changeset/*.md` intent files for semver bumps.
- `changeset version` updates package + CHANGELOG.
- Internal `@lab/*` package publish smoke with `pnpm pack`.

## Stack

- @changesets/cli 2.26.2

## Scripts

Run `npm install && npm run build` to exercise the pipeline.

## Project Structure

- `package.json` — dependencies and npm scripts.
- `packages/` — workspace packages.
