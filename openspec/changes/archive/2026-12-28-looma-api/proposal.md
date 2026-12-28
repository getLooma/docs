## Why

Developers who connect their own systems to Looma need documentation made for them: how to sign in, every
query and mutation with an example they can copy, and a changelog that says what a new version changes and what
to do about it. The product changelog is written for support teams and does not answer that.

## What Changes

- **A Looma API section** (`src/content/docs/api/`): guides (overview, first request, tokens and access,
  versions, limits, errors, webhooks), one page per query and mutation, and pages for objects, inputs and enums.
- **The reference comes from the schema.** Each released schema is copied to `api/schemas/`; `just api` writes the
  reference pages from it and from `api/examples.mjs`. `just check` fails when a page is out of date or an example
  does not run against the schema.
- **Examples in GraphQL, curl, JavaScript, Python and Go**, beside the text on a wide screen and below it on a
  phone. The chosen language is remembered.
- **An API changelog** (`src/content/api-changelog/`, `/api/changelog/`): by version, with the type of each change,
  what to do for the ones that can break code, filters and an Atom feed. A difference between two versions' schemas
  without an entry fails `just check`.
- **Home page**: a card for the section.

## Capabilities

### New Capabilities

- `docs-api`: the API section, its generated reference and its changelog.

### Modified Capabilities

- `docs-site`: `api/` is a section.

## Non-goals

- No console to send requests from the docs: a token must not be typed into a public site.
- No version menu while there is one version. The page names its version; a second version adds the menu.
- No change to the product changelog.

## Impact

`src/content/docs/api/`, `src/content/api-changelog/`, `api/`, `scripts/api-reference.mjs`, `scripts/api-schema.mjs`,
`scripts/lib/{api-reference,markdown-copies}.mjs`, `scripts/{check-site.mjs,budget.json}`, `scripts/test/api.test.mjs`,
`src/components/{ApiChangelog,Head,PageTitle}.astro`, `src/lib/{api-changelog,changelog}.mjs`, `src/styles/api.css`,
`src/pages/api/changelog/feed.xml.ts`, `src/{sections.mjs,content.config.ts}`, `astro.config.mjs`, `justfile`,
`.gitleaks.toml`, `.prettierignore`. One new development dependency: `graphql`.
