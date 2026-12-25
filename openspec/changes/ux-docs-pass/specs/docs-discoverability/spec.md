## ADDED Requirements

### Requirement: Search finds content, not page furniture

The page actions and the licence line SHALL be left out of the search index. A search with no result
SHALL suggest checking the spelling or using one word.

#### Scenario: Page actions are not indexed

- **WHEN** `just check` inspects every built page
- **THEN** every "Copy Markdown" and "Open in" control, and the licence line, is inside an element
  marked `data-pagefind-ignore`

### Requirement: Page actions stay out of the way

"Copy Markdown" and the "Open" menu SHALL sit under the page title, and at the end of the page on
phones. The menu SHALL open and close with its own button, close with Escape, and expose whether
it is open to assistive technology. The copy action SHALL work on every page, the home page
included.

#### Scenario: The actions point at the page's Markdown copy

- **WHEN** `just check` inspects a built page
- **THEN** the copy button and "View in Markdown" name that page's Markdown copy, which exists, and
  the menu is a `details` element
