# docs-site Specification

## Purpose
Looma's public documentation site: a static Astro Starlight build whose pages follow a fixed
information architecture under stable, readable URLs, with text and code licensed separately and
every tool coming from the dev shell.

## Requirements

### Requirement: The site is a static Astro Starlight build

The repository SHALL build the documentation site with Astro Starlight into static, prerendered
HTML under `dist/` with `pnpm build`, run through `just build`. Every page SHALL be a Markdown
(`.md`) or MDX (`.mdx`) file under `src/content/docs/`, and the build SHALL need no network access
and no secret.

#### Scenario: A clean checkout builds

- **WHEN** `just build` runs in the dev shell on a clean checkout after `pnpm install --frozen-lockfile`
- **THEN** it exits 0 and `dist/index.html` exists

#### Scenario: A page outside the content directory is rejected

- **WHEN** a Markdown page is added under `src/pages/` instead of `src/content/docs/`
- **THEN** `just check` fails and names the file

### Requirement: Pages follow the information architecture

Every page SHALL live under one of the top-level section directories `getting-started/`,
`inbox/`, `issues/`, `ai/`, `integrations/`, `api/`, `team/`, `privacy/`, `faq/` or `changelog/` in
`src/content/docs/`, except the home page `index.mdx`. Integration pages SHALL live one directory
per provider under `integrations/` (for example `integrations/shopify/`). The API reference SHALL live under
`api/queries/` and `api/mutations/`, with groups of their own in the sidebar. A section SHALL appear in
the sidebar only once it holds at least one page.

#### Scenario: A page in an unknown section fails the check

- **WHEN** a page is added at `src/content/docs/billing/plans.md`
- **THEN** `just check` fails, naming the page and the allowed section directories

#### Scenario: An empty section is not in the sidebar

- **WHEN** the site is built and `src/content/docs/team/` holds no page
- **THEN** no sidebar group for Team and roles is rendered

#### Scenario: The changelog is the last section

- **WHEN** the site is built with `src/content/docs/changelog/index.mdx`
- **THEN** the sidebar's last group is Changelog

### Requirement: URLs are stable and readable

Page URLs SHALL be derived from the file path: lowercase, hyphen-separated, with a trailing
slash (`/integrations/shopify/install/`), and SHALL never include a file extension or a date. The
site SHALL be built with `trailingSlash: 'always'` and `build.format: 'directory'`.

#### Scenario: A file path maps to its URL

- **WHEN** `src/content/docs/integrations/shopify/install.md` is built
- **THEN** `dist/integrations/shopify/install/index.html` exists

#### Scenario: An uppercase or underscored file name fails the check

- **WHEN** a page is added at `src/content/docs/inbox/Assign_Conversations.md`
- **THEN** `just check` fails and names the file

### Requirement: Licensing is split between text and code

The repository SHALL contain `LICENSE` (MIT) and `LICENSE-docs` (CC BY 4.0, full legal text).
`README.md` and `CONTRIBUTING.md` SHALL state that everything under `src/content/` and every image
under `src/assets/` is licensed under CC BY 4.0, that the files under `src/brand/` and
`public/brand/` are Looma's trademarks and licensed under neither, and that every other file is
licensed under MIT. The site footer SHALL show the CC BY 4.0 notice with a link to the license.

#### Scenario: Both license files exist

- **WHEN** `just check` runs
- **THEN** it fails if `LICENSE` does not contain the MIT license text or `LICENSE-docs` does not
  contain the CC BY 4.0 legal code

#### Scenario: The footer carries the docs license

- **WHEN** any built page is inspected
- **THEN** its footer links to the CC BY 4.0 license

#### Scenario: The trademark exception is stated

- **WHEN** `just check` runs
- **THEN** it fails if `README.md` or `CONTRIBUTING.md` does not name `src/brand/` and
  `public/brand/` as excluded from both licenses

### Requirement: Tooling comes from the dev shell

Every tool the repository uses (Node, pnpm, Prettier, just, Vale, lychee, gitleaks, actionlint)
SHALL come from the Nix dev shell pinned by `flake.lock`; Node packages SHALL be pinned to exact
versions in `package.json` and installed from `pnpm-lock.yaml`. The `justfile` SHALL provide
`dev`, `build`, `fmt`, `fmt-check`, `test`, `routes` and `check`.

#### Scenario: No range versions

- **WHEN** `just check` runs
- **THEN** it fails if any dependency in `package.json` uses a range (`^`, `~`, `*`, `>`, `latest`)

#### Scenario: Staged files are formatted on commit

- **WHEN** a contributor commits a Markdown file that Prettier would change
- **THEN** the pre-commit hook formats it and re-stages it before the commit is recorded

### Requirement: The home page leads to the guides

The home page SHALL have a "Start here" group of links to the setup wizard, adding the chat widget
and first steps in the inbox, and at least one link to a page of every section that holds a page. It
SHALL have no table of contents.

#### Scenario: A section without a card fails the check

- **WHEN** a section holds a page and the home page's content has no link into it
- **THEN** `just check` fails and names the section

### Requirement: The 404 page offers a way forward

The 404 page SHALL link to the home page, the setup wizard, the chat widget guide and the FAQ with
absolute paths, and SHALL show the site's sidebar and search. It SHALL NOT be listed in the
sitemap, in the `llms.txt` files or in `published-routes.txt`.

#### Scenario: A dead end fails the check

- **WHEN** `just check` inspects `dist/404.html`
- **THEN** it fails if one of those links is missing or does not lead to a built page

### Requirement: The sidebar shows where the reader is

The sidebar SHALL render every group collapsed except the one holding the current page. On load,
and each time the phone menu opens, the current page's item SHALL be within view without the
reader scrolling. Within a section, pages SHALL be ordered with `sidebar.order`: basics and setup
first, reference last.

#### Scenario: Only the current group is open

- **WHEN** `just check` inspects a built page
- **THEN** the page's own item is marked as current inside the only open sidebar group, and on the
  home page no group is open

#### Scenario: A repeated order fails the check

- **WHEN** two pages of a section share a `sidebar.order`
- **THEN** `just check` fails and names both pages
