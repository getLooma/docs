---
title: Send data
description: Send customers and conversations from your own systems to Looma with the same address and token, then check that every one of them was kept.
sidebar:
  order: 3
---

Send the customers and conversations of a system Looma has no integration for. You use the same address and
[access token](/api/tokens-and-access/) as for everything else. The token needs **Read and write** for
conversations, customers or both.

## Send conversations

[`conversationsUpsert`](/api/mutations/conversations-upsert/) takes up to 250 conversations with their
messages. Put the customer inside the conversation, with their email. Looma then adds a customer it doesn't
know yet.

```json title="Variables"
{
  "input": {
    "conversations": [
      {
        "externalId": "ticket-4521",
        "subject": "Order arrived damaged",
        "customer": { "email": "jane@example.com", "name": "Jane Doe" },
        "messages": [
          {
            "externalId": "msg-1",
            "sender": "CUSTOMER",
            "body": "The mug inside the box is broken.",
            "sentAt": "2027-01-15T12:04:00Z"
          }
        ]
      }
    ]
  }
}
```

`externalId` is the id in your own system. Looma uses it to recognize what you already sent:

- **Send a conversation again** with its new messages, and Looma adds only the messages it doesn't have.
- **Send the same request twice**, and nothing is added twice.

To send customers without a conversation, use [`customersUpsert`](/api/mutations/customers-upsert/).

## Send customer details

Add `metafields` to a customer, here or in `customersUpsert`, to keep details such as their plan:

```json title="Variables"
{
  "input": {
    "customers": [
      {
        "externalId": "customer-123",
        "email": "jane@example.com",
        "metafields": [
          { "key": "plan", "value": "gold" },
          { "key": "team", "value": "t-9" }
        ]
      }
    ]
  }
}
```

Name each one by its `key`, or by its `definitionId`, which you can copy in **Settings → Metadata**. A key nobody
has defined is kept as text. See [metafields](/inbox/metafields/) for what your team can do with them.

For a customer Looma already knows, [`metafieldsSet`](/api/mutations/metafields-set/) sets up to 25 at once
and answers right away.

## Send what customers share

A [metaobject](/inbox/metaobjects/) is something several customers share, such as a team. Define it in
**Settings → Metadata** or with
[`metaobjectDefinitionCreate`](/api/mutations/metaobject-definition-create/), then send yours with
[`metaobjectsUpsert`](/api/mutations/metaobjects-upsert/):

```json title="Variables"
{
  "input": {
    "definitionKey": "team",
    "metaobjects": [
      {
        "externalId": "t-9",
        "fields": [
          { "key": "name", "value": "Red squad" },
          { "key": "tier", "value": "Gold" }
        ]
      }
    ]
  }
}
```

To link a customer to it, set the metafield with the definition's key to its `externalId`. In the example above,
`"key": "team", "value": "t-9"` puts Jane in Red squad. You can send the two in either order.

Where a customer may have several, send a list in `values` instead. It replaces the list you sent before, and an
empty one clears it:

```json
{ "key": "contract", "values": ["c-1", "c-2"] }
```

A field that [connects to another metaobject](/inbox/metaobjects/#connect-metaobjects-to-each-other) takes an
`externalId` in `value`, or up to 100 in `values`, the same way.

## Check what was kept

Looma answers right away with a job, and works through your data after. Ask for the
[`job`](/api/queries/job/) with its id until `status` is `DONE`. It says how many were kept, and names each
one that was left out with what to do about it.

| Reason              | What to do                                                       |
| ------------------- | ---------------------------------------------------------------- |
| `UNKNOWN_CUSTOMER`  | Send it again with the customer's email inside the conversation. |
| `INVALID_EMAIL`     | Send only the address, such as `jane@example.com`.               |
| `TOO_LONG`          | Shorten the id or email to 1,000 characters or fewer.            |
| `INVALID_CHARACTER` | Remove the null character from the text.                         |

Your integration's page shows the same under **Data received**.

A `FAILED` job kept nothing. Send the request again.

## Find a conversation you sent

Filter [`conversations`](/api/queries/conversations/) by the id from your system:

```graphql
{
  conversations(first: 1, filter: { externalId: "ticket-4521" }) {
    nodes {
      id
      status
    }
  }
}
```

A token finds only what its own integration sent.
