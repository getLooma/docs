# docs-api Specification

## Purpose
The public API has a complete reference, guides and a changelog on the docs site.

## Requirements

### Requirement: The API reference is generated from the released schema

The repository SHALL hold a copy of each released API schema in `api/schemas/`, and the pages of queries, mutations,
objects, inputs and enums SHALL be generated from the newest one by `just api`. Each query and mutation page SHALL
state the access a token needs, the cost, the arguments and what is returned.

#### Scenario: A page is out of date

- **WHEN** a generated page differs from what the schema and the examples give
- **THEN** `just check` fails and names the page

#### Scenario: An operation without an example

- **WHEN** the schema has a query or mutation that `api/examples.mjs` has no example for
- **THEN** `just check` fails and names it

### Requirement: Examples run

Each query and mutation SHALL have an example in GraphQL, curl, JavaScript, Python and Go that send the same request,
and an answer computed by running it against the schema with invented data.

#### Scenario: An example asks for a field that does not exist

- **WHEN** an example names a field the schema lacks
- **THEN** `just check` fails with the field's name

### Requirement: The API has its own changelog

`/api/changelog/` SHALL list every change by API version, the newest first, with its type. A breaking or deprecated
change SHALL say what to do. It SHALL have an Atom feed at `/api/changelog/feed.xml`, and filters by version and for
breaking changes once there are two versions.

#### Scenario: A schema change without an entry

- **WHEN** two consecutive versions' schemas differ in an element that no entry of the newer version lists
- **THEN** `just check` fails and names the element

#### Scenario: A breaking change without an action

- **WHEN** an entry of type `breaking` has no `action`
- **THEN** `just check` fails and names the entry
