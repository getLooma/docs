## Context

Every page is Markdown under `src/content/docs/`: the search index, the Markdown copies, `llms.txt`, the edit links
and the checks all start from those files.

## Decisions

### D1. Generated pages are committed Markdown

`scripts/api-reference.mjs` renders the newest schema into Markdown files, and `--check` (in `just check`) compares
them. Astro routes made at build time would have needed every tool above to learn about them. Descriptions in the
schema are the text of the reference, so a correction starts there.

### D2. The schema is a copy

`just api-schema <dir>` copies the released schemas from a folder; `--check` fails when a copy differs. The copy is
public already: the API answers introspection.

### D3. Answers are computed

An example is a query and invented data. `graphql` 16.14.2 (exact, development only) validates the query and runs it
on that data, so the answer shown has exactly the fields asked for, with the right types. Its cost is counted the way
the API counts it.

### D4. Layout

A reference page has no table of contents; its example takes that room from 72rem and stays in view. Below that it
follows the text. Tabs are Starlight's, synced across pages, about 3 kB of script, so pages with tabs have a budget
of their own. The Markdown copies hold one
code block per language, without the tabs. Queries, mutations and types are groups of
their own in the sidebar, closed unless they hold the current page.

### D5. The API changelog is a collection of its own

Entries carry the version, a type (breaking, deprecated, changed, new, fixed), `action` (required for the first two)
and `schema`, the elements they change. The filters are radio buttons read by CSS, without script, and appear from
the second version on. The feed reuses the changelog's Atom code.

### Nothing internal

The pages describe what an admin sees in Looma and what a request returns. Ids, names and messages are invented.

## Risks

- A schema can change without a new copy here. `--check` against the released folder is part of releasing a version.
