# CLAUDE.md

Guidance for Claude Code (and any agent) working in this repository.

## This repository is public

getLooma/docs is Looma's **public, open-source user documentation** (docs.getlooma.io). Every
file, commit, branch name, issue, pull request and OpenSpec change here is world-readable.
Looma's code repositories are private. Never write any of the following here, in a page or
anywhere else:

- internal host names, URLs, IP addresses or ports;
- names of private repositories, services, packages, tables, queues or workflows;
- environment variables or configuration that users cannot set;
- infrastructure, vendor or security internals, beyond what a user must do;
- unreleased or planned features, or release dates;
- any real customer, organization, person, email, phone, order or message.

`just check` (`scripts/check-public`) catches some of this mechanically; it is not a licence to
rely on it.

## What it is

- An Astro Starlight site. Pages are Markdown under `src/content/docs/<section>/`. The sections
  and their order are in `src/sections.mjs` (design.md D3 of OpenSpec change `docs-site`): one
  directory per section, lowercase hyphenated file names, a section appears in the sidebar with
  its first page. The home page is `src/content/docs/index.mdx`.
- The changelog (`/changelog/`, OpenSpec change `changelog`): one entry per file in
  `src/content/changelog/` (`YYYY-MM-DD-<slug>.md`, the `changelog` collection), rendered by
  `src/components/Changelog.astro`, with an Atom feed at `/changelog/feed.xml`; shared code in
  `src/lib/changelog.mjs`. STYLE_GUIDE.md "Changelog entries" says what may be announced.
- Every page has a unique `title` (≤ 60) and `description` (50–160), required by
  `src/content.config.ts`. Optional `faq` frontmatter feeds `FAQPage` JSON-LD.
- `STYLE_GUIDE.md` is binding for all user-facing text: answer first, the product vocabulary,
  invented sample data only.
- The Looma API section (OpenSpec change `looma-api`): `just api` writes its reference pages from
  `api/schemas/` and `api/examples.mjs`; never edit them. Its changelog is `src/content/api-changelog/`.
- The home page has a card for every section: a new section needs one (`just check` says so). The
  page buttons, the sidebar script and the 404 page are ours (`src/components/`,
  `src/pages/404.astro`, OpenSpec change `ux-docs-pass`), not a plugin's.
- Docs describe **released** behaviour only.
- A page that moves or disappears needs an entry in `redirects.json`; after adding a page run
  `just routes` (it appends to `published-routes.txt`, never removes).
- Licences: text and images (`src/content/`, `src/assets/`) CC BY 4.0 (`LICENSE-docs`), everything
  else MIT (`LICENSE`), fonts in `src/fonts/` SIL OFL. The brand files in `src/brand/` and
  `public/brand/` are Looma's trademarks under neither licence (`src/brand/NOTICE`).
- The brand (OpenSpec change `docs-brand`): byte copies of `https://getlooma.io/brand/*-v1`, pinned
  by sha256 in `src/brand/sources.json`; `just brand` fetches them and regenerates
  `public/favicon.svg`; `just check` verifies them offline. Colours and fonts live in
  `src/styles/brand.css`, held to WCAG AA by `scripts/test/brand.test.mjs`. Never edit a brand
  file by hand; a new kit version is a new change.

## Commands

All tooling comes from the Nix dev shell (`flake.nix`, `flake.lock`); never install tools
globally. Run from the repo root inside the shell (`direnv allow`, or `nix develop -c <cmd>`).

- `just dev` (preview), `just build`, `just fmt`, `just test`, `just routes`, `just serve`
  (the production Caddyfile over `dist/`), `just image` (needs Docker).
- `just check`: everything CI runs (format, workflows, repository files, tests, build with link
  validation, built-site checks, redirects, public-content scan, Vale, Caddy smoke test).
- Owner-only (admin `gh` login): `just ruleset-apply`, `just ruleset-check`,
  `just repo-settings apply|check`.

## UI and UX work

Load the `ui-ux-pro-max` skill (`.claude/skills/`, a copy of `nextlevelbuilder/ui-ux-pro-max-skill`, MIT,
its licence beside it, without its Next.js guidelines) before changing or reviewing how the site looks or behaves, and go through
`references/quick-reference.md` sections 1 to 3 before opening a pull request. From its folder: `python3 -B scripts/search.py "<2 to 5 words>" --domain ux`,
or `--stack astro`. It is a checklist, not our design: the brand (`src/styles/brand.css`,
`docs-brand`) and Starlight's own components win over it. Never take a palette or font from it, and never
run `--design-system` or `--persist`.

## Contributions and merging

Anyone may propose; only `@getLooma/dev` merges. `main` is protected by the
ruleset in `.github/rulesets/main.json` (phased, design.md D19). Every commit is signed off
(`git commit -s`, DCO). Pull requests from `drafts/` branches come from the Looma docs bot and
are reviewed and merged by a maintainer like any other; the bot never merges.

## Tests

- **Every bug gets a regression test**, whoever found it and however small. Write the test first, watch
  it fail for the bug's own reason, then fix the bug; the test stays. When no test can reach it, say so in
  the pull request and what was checked by hand instead.

## Scope is owned by OpenSpec

Every non-trivial change starts as an OpenSpec change under `openspec/changes/<name>/`
(`proposal.md`, `specs/<capability>/spec.md`, `design.md`, `tasks.md`; schema `spec-driven`,
rules in `openspec/config.yaml`). The `openspec` CLI is on the dev-shell PATH via
`scripts/openspec` (pinned, through `pnpm dlx`). `/opsx:propose` → approval → `/opsx:apply` →
merge → `/opsx:archive`. `openspec validate --strict` passes before a proposal is presented.
Remember: OpenSpec changes here are public too.

## Workflows

- `ci.yml` runs for every pull request, forks included, and must never reference a secret.
- No `pull_request_target` or `workflow_run`, ever; actions are pinned to a full commit SHA.
  `scripts/check-workflows.mjs` enforces both.
- `deploy.yml` deploys `main` only; its Coolify secrets live in the `production` environment.
