## ADDED Requirements

### Requirement: The changelog page can be scanned by date

The changelog page's table of contents SHALL list every date, newest first, added at build time.
Every date and entry heading SHALL carry a link to itself, and dates SHALL be visibly separated
and larger than entry titles.

#### Scenario: Every date is in the table of contents

- **WHEN** the site is built with entries on two dates
- **THEN** `node scripts/check-site.mjs dist` finds a table of contents link to each date, in order
