## ADDED Requirements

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
