# Project Directory Structure

This document describes the project's directory structure.

## Overview

The project follows a clean separation of concerns with organized subdirectories for different types of content and functionality.

## Directory Structure

```
Root Level:
├── CLAUDE.md                      # AI assistant guidelines (project-wide)
├── AGENTS.md                      # Agent workflow documentation (project-wide)
└── ... (other root files)

src/
├── _data/
│   ├── course-configs/             # Course JSON files
│   │   ├── course_2a_nenggao_113_summer.json
│   │   ├── course_3a_sunshot_113_summer.json
│   │   └── course_template.json    # Template for new courses
│   ├── i18n/                       # Internationalization data
│   │   ├── zh-TW.json             # Traditional Chinese translations
│   │   └── en-US.json             # English translations
│   ├── coursesList.js              # Dynamic course list generator
│   ├── course-validator.js         # Validation logic
│   ├── courseHelpers.js            # getI18nField() for structured course fields
│   ├── courseInnovations.js        # Innovation essay loader
│   ├── materialHelpers.js          # Material / Doc access helpers
│   ├── pdfTextCache.js             # PDF text cache loader
│   ├── tagHelpers.js               # Per-language tag access
│   ├── i18n.js                     # i18n utilities
│   ├── locale.js                   # Locale detection
│   └── site.json                   # Site metadata
├── _includes/
│   ├── components/                 # Reusable UI components
│   │   ├── course-breadcrumb.njk   # Course navigation
│   │   ├── course_nav.njk          # Unused; course-breadcrumb.njk replaces it
│   │   ├── drive.njk               # Google Drive integration
│   │   └── lang_switcher.njk       # Language switching
│   ├── layouts/                    # Page layouts
│   │   └── base.njk               # Base layout template
│   └── macros/                     # Template utilities
│       ├── i18n.njk               # i18n helper macros
│       └── utility-filters.njk     # Utility filters
├── courses/                        # Course page templates
├── zh-TW/                         # Traditional Chinese pages
├── en-US/                         # English pages
└── ... (other template files)

scripts/
├── sync/                           # Synchronization scripts
│   └── fetch-drive.mjs             # Google Drive sync script
├── migration/                      # Data migration scripts
│   └── migrate-material-schema.mjs # Schema migration tool
└── validation/                     # Validation scripts
    ├── validate-courses.js         # Course validation script
    └── validate-innovations.js     # Innovation file validation script

public/                             # Static assets
├── css/
├── images/
└── js/
```

## Working with Course Data

### Adding New Courses
1. Copy `src/_data/course-configs/course_template.json`
2. Rename to `course_[identifier].json`
3. Update all required fields according to validation schema
4. Run `npm run validate` to ensure data integrity

### Validation Commands
```bash
npm run validate              # Validate all course data
npm run validate:watch        # Watch for changes and validate
npm run build                 # Includes automatic validation
```

### Google Drive Sync
```bash
npm run sync:drive           # Sync content from Google Drive
```

The sync script reads and writes the course files in `src/_data/course-configs/`.

### Course JSON Quick Reference
- Place all course files inside `src/_data/course-configs/`.
- `material.*` holds arrays of resources. Supported `type` values:
  - `drive-folder`: stores a Google Drive folder ID. The sync script replaces `items` with the folder's files (each file includes `id`, `name`, `mimeType`, `tags`, preview/download URLs, etc.).
  - `drive-file`: tracks a single Drive asset such as PDFs or sheet music.
  - `pdf`: a single Drive PDF, handled like `drive-file`; the validator does not check its `id`.
  - `manual`: use when you want to maintain `items` by hand (sync will not override).
  - `youtube`: list of `{ id, title }` entries for embedded videos.
- `docs.*` centralizes Google Docs IDs. Each entry should specify `{ type: "google-doc", id: "..." }`. The sync task fills `content`, `downloadUrl`, and `lastSynced`.
- Legacy keys (`drive_folders`, `google_docs`, `files.*`, `youtube_videos`, root-level `tags`) are **blocked** by `npm run validate`.

### Template Helpers for Material / Docs
`src/_data/materialHelpers.js` exposes common helpers across Nunjucks templates:

- `materialHelpers.getMaterialItems(course, key, options?)`  
  Flattens `material[key]` into a list of ready-to-render items. Supports `options.onlyPdf` and custom filters.
- `materialHelpers.hasMaterial(course, key, options?)`  
  Boolean convenience wrapper used to toggle UI pills/sections.
- `materialHelpers.getDoc(course, key)`  
  Returns a doc entry (with `content`, `downloadUrl`, `lastSynced`) or `null`. Use this instead of referencing `course.docs` directly.

Always prefer these helpers over manual traversal so templates stay consistent with future schema tweaks.

### Verification Checklist
Before opening a PR or merging:

1. Run `bash .claude/validate.sh`. It must pass.
2. Open the pages your change affects.

Run `npm run sync:drive` only when you need to test Drive content, and don't commit what it writes.
