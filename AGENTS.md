# Repository Guidelines

## Project Structure & Module Organization
Eleventy 3 compiles everything inside `src` into `_site`. Course metadata lives in `src/_data/course-configs/` (one `course_*.json` per offering), is loaded by `src/_data/coursesList.js`, and is checked by `src/_data/course-validator.js`. Reusable layouts are under `src/_includes/layouts` and `src/_includes/components`, while route-level views stay in `src/courses/`, `src/discussion/`, and `src/index.njk`. Static assets belong in `public/` (e.g., `public/css/site.css`, `public/js/lang-dynamic.js`). Automation scripts such as `scripts/sync/fetch-drive.mjs` and `scripts/validation/validate-courses.js` handle Drive sync and schema checks; skim `docs/development/STRUCTURE.md` for a directory deep dive.

## Build, Test, and Development Commands
- `npm install` - install Eleventy, Pagefind, and helper tooling.
- `npm run dev` - start Eleventy with live reload at `localhost:8080`.
- `npm run build` - validate course data, build `_site/`, and index it with Pagefind (the `prebuild`/`postbuild` hooks run the first and last steps).
- `npm run deploy` - alias of `npm run build`.
- `GOOGLE_API_KEY=... npm run sync:drive` - mirror Drive folders locally.
- `npm run validate` / `npm run validate:watch` - enforce `course_*.json` schema.

## Coding Style & Naming Conventions
Use two-space indentation for JS/Nunjucks, keep imports and filters sorted, and prefer `const` for helpers. Name course configs `course_<class>_<theme>_<year>_<season>.json` (`course_3a_sunshot_113_summer.json`) and keep the `slug` inside kebab-case (`3a-sunshot-113-summer`). Component filenames stay kebab-case as well (`course-breadcrumb.njk`). Keep Tailwind classes declarative (layout > typography > effects) and avoid ad-hoc inline styles that deviate from `public/css/site.css`.

## Simple vs. Easy
Adopt the principle of **building simple (unbraided) artifacts, not just easy (convenient) code**. Favor designs that keep data, templates, and behaviors loosely coupled even if that extra thought feels slower in the moment. When evaluating solutions:
- Prefer reshaping a feature so it stays within the existing layers (data ➝ templates ➝ JS) over adding cross-cutting helpers or hidden state.
- Remove incidental complexity (duplicate config, repeated selectors, brittle selectors) instead of masking it with quick fixes or nested conditionals.
- Document invariants and entry points when you must introduce complexity, so the next change can still be simple to reason about.
- Treat "easy" shortcuts (inline styles, ad-hoc scripts, implicit globals) as last resorts—reach for them only after confirming the simple shape truly cannot fit the requirement.

## Testing Guidelines
Before opening a PR, run `bash .claude/validate.sh` (it must pass), then open the pages your change affects. The script validates course data, builds with the GitHub Pages subpath, and checks the built HTML. While editing course JSON, use `npm run validate:watch` for quick feedback; it checks required fields, tag formats, and Drive IDs through `src/_data/course-validator.js`.

## Commit & Pull Request Guidelines
Follow the Conventional Commit style already used (`feat(course-ui): ...`, `fix(i18n): ...`). Scope names should map to directories (`course-data`, `i18n`, `scripts`). PRs need: a concise summary, linked issue (if any), validation proof (`.claude/validate.sh` output), and screenshots for visual or content shifts (e.g., `/courses` filters, gallery pages). Mention any Drive assets that must be pre-synced, and keep secrets out of diffs.

## Data Sync & Configuration
Store Drive folder IDs as `material.<key>` entries with `type: "drive-folder"` (see `docs/development/material-system.md`) and ensure they are "Anyone with the link can view" before syncing. Supply `GOOGLE_API_KEY` via `.env` or CI secrets, never hard-coded. After syncing, commit only metadata JSON -- asset payloads remain remote. When adjusting site settings, change `src/_data/site.json` and keep bilingual strings updated in `src/_data/i18n/*.json`.
