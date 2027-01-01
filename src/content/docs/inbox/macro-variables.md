---
title: Macro variables
description: The variables a macro can use, such as the customer's first name or latest order total, and where Looma finds each value.
sidebar:
  order: 10
---

A macro can use the variables below. Looma fills each one in from your organization's own data when an
agent inserts the macro, and keeps the placeholder when it has no value, so the agent fills it in
by hand before sending. The name in bold is the variable's button in the macro editor.

| Variable                                          | Filled in with                                            |
| ------------------------------------------------- | --------------------------------------------------------- |
| **Customer name** `{{customer.name}}`             | The customer's name                                       |
| **Customer first name** `{{customer.first_name}}` | The first word of the customer's name                     |
| **Customer email** `{{customer.email}}`           | The customer's email address                              |
| **Latest order number** `{{order.latest.number}}` | The number of the customer's most recent order            |
| **Latest order total** `{{order.latest.total}}`   | That order's total and currency, such as `42.50 EUR`      |
| **Latest order date** `{{order.latest.date}}`     | The day that order was placed, such as `20 November 2026` |
| **Agent name** `{{agent.name}}`                   | The name of the member inserting the macro                |
| **Agent first name** `{{agent.first_name}}`       | The first word of that member's name                      |
| **Organization name** `{{organization.name}}`     | Your organization's name                                  |

## Metadata

A macro can also use your own metadata. Type the placeholder in the reply, with the key shown in
**Settings → Metadata**:

- `{{conversation.field.order_size}}` for the [conversation field](../custom-fields/) with the key
  `order_size`;
- `{{customer.metafield.plan}}` for the [metafield](../metafields/) with the key `plan`;
- `{{customer.metafield.team.tier}}` for the field `tier` of the customer's `team`, a
  [metaobject](../metaobjects/);
- `{{customer.metafield.company.contracts.name}}` for the names of the `contracts` the customer's `company`
  [connects to](../metaobjects/#connect-metaobjects-to-each-other). Several are separated by commas, up to 10.

## Where the values come from

- **Customer values** come from what your organization holds about the customer: the details from
  the integration the conversation arrived through first, then the newest details from your
  other integrations.
- **Order values** come from the customer's most recent order in your organization.
- Looma reads only your organization's data.

## How values are written

- A value is written on one line: line breaks become spaces.
- A value is cut to 200 characters.
- A value can never add a placeholder of its own.

## Related

- [Reply with macros](../macros/): insert a macro and fill in missing values.
- [Create and manage macros](../manage-macros/).
