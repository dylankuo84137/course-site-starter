# Base Path, Drive Integration, Gallery, and AI Accessibility

## Base Path

The site deploys to a GitHub Pages project subpath (e.g., `/course-site-starter/`).
All internal links must use the `url` filter — never hardcode absolute paths.

`.eleventy.js` sets the prefix:
```javascript
pathPrefix: process.env.ELEVENTY_BASE || '/'
```

**In templates:**
```html
<!-- Correct -->
<a href="{{ '/courses/2a' | url }}">Link</a>
<link href="{{ '/css/site.css' | url }}">

<!-- Wrong — breaks on subpath deployment -->
<a href="/courses/2a">Link</a>
```

Before opening a PR, run the gate. It builds with the subpath and fails on absolute-path leaks:
```bash
bash .claude/validate.sh
```

### Locale-aware URL variables

When a URL changes by locale, derive it with Nunjucks inline-if and capture with `set` — **not** per-branch repetition:

```njk
{%- set _url = ('/path.txt' if lang == locale.default else '/' + lang + '/path.txt') | url -%}
```

The `| url` pipe applies to the resolved string (correct parenthesization is essential — pipe on the outside). Established precedent: `src/_includes/components/lang_switcher.njk:23`.

*Do-not #7 reminder*: this is Nunjucks inline-if (`X if cond else Y`), not a JS ternary (`cond ? X : Y`). The rule only bans the JS form.

## Drive Integration

- Auto-tag Drive items: grade, semester, unit and domain come from the course JSON; `[tag]`/`#tag` notation comes from the filename
- Sync script (`scripts/sync/fetch-drive.mjs`) only mutates JSON — never templates
- Handle Drive shortcuts by resolving target file ID (not the shortcut ID)
- Fail gracefully in CI: warn on sync errors, never block the build

## Gallery & Search

**Gallery (`public/js/gallery.js`):**
- One overlay element, keyboard nav: ← / → (prev/next), ESC (close)
- Simple text filter narrows thumbnails
- Image loading: try Drive thumbnail first, fallback to `uc?export=view` URL
- Keep `gallery.js` minimal and focused — no extra features

**Search (Pagefind):**
- Build index: built automatically by the `postbuild` hook on `npm run build` (no separate step, no `--force-language`)
- Runtime: load from local index first, CDN fallback if index missing
- Language: both UI languages search the `zh-hant` index (`language` in `__initPagefind`, `base.njk`), because course pages are built only in Chinese with hidden English text. Results show the `title_en` metadata in the English UI
- Neither `npm run dev` nor `npm run dev:fast` builds the index. Run `npm run build` to create or refresh it before testing search

## AI Accessibility

Goal: make all content machine-readable for AI tools (NotebookLM, ChatGPT, Claude, etc.)

**HTML structure:**
- Use semantic tags: `<article>`, `<section>`, `<nav>`, `<aside>`
- Strict heading hierarchy: h1 → h2 → h3 (no skips)
- Unique fragment IDs on all content blocks: `id="unit-2-lesson-3"`
- `<time datetime="...">` for all dates
- Meaningful alt text describing educational content (not just "photo")

**Metadata:**
- JSON-LD schema on each course home page (`@type: "Course"`), built by the `jsonLD` filter in `.eleventy.js`
- Required fields: `name`, `description`, `provider`, `educationalLevel`, `teaches` (the course's `learningObjectives`, or its `unit` when it has none)
- `<meta name="description">` with 2-3 sentence summary

**Machine-readable endpoints (already built):**
- `/llms.txt` — machine-readable course discovery index (Markdown; + `/en-US/llms.txt`)
- `/llms-full.txt` — full-payload corpus: Doc prose + material catalog + PDF text inlined (Markdown; + `/en-US/llms-full.txt`)
- `/feed.json` — course updates with ISO timestamps
- `/sitemap.xml` — all pages with priority/changefreq

**Links:** use descriptive text, not generic phrases:
```html
<!-- Good -->
<a href="{{ '/courses/2a-nenggao/workbook' | url }}#week-3">Week 3 Firefly Study</a>

<!-- Bad -->
<a href="{{ '/courses/2a-nenggao/workbook' | url }}">Click here</a>
```
