---
title: API errors
description: Every error code of the Looma API with its HTTP status, what causes it and how to fix it, and how to send a request again safely.
sidebar:
  label: Errors
  order: 7
---

When a request fails, the answer has an `errors` list. `extensions.code` says what kind of problem it is,
and `message` says what to do.

```json
{
  "errors": [
    {
      "message": "conversations.nodes.customer needs a token with read_customers access",
      "extensions": {
        "code": "ACCESS_DENIED",
        "requiredAccess": "read_customers"
      }
    }
  ]
}
```

## Codes

| Code                          | Status | How to fix it                                                                                            |
| ----------------------------- | ------ | -------------------------------------------------------------------------------------------------------- |
| `BAD_REQUEST`                 | 400    | Correct what the message names: a field that doesn't exist, a missing argument or a missing header.      |
| `MAX_COST_EXCEEDED`           | 400    | Ask for fewer items. See [what a request costs](/api/limits/#what-a-request-costs).                      |
| `UNAUTHENTICATED`             | 401    | Check that the token is complete, and not revoked or past its end date.                                  |
| `PLAN_REQUIRED`               | 402    | Your plan doesn't include the API. An admin chooses a plan, or updates the payment, on the Billing page. |
| `ACCESS_DENIED`               | 403    | Create a token with the access in `requiredAccess`. If the integration is off, turn it on from its page. |
| `NOT_FOUND`                   | 404    | Check the address: `https://api.getlooma.io/graphql`.                                                    |
| `IDEMPOTENCY_KEY_IN_PROGRESS` | 409    | The first request with this key is still running. Wait a moment and send it again.                       |
| `IDEMPOTENCY_KEY_REUSED`      | 422    | Use a new `Idempotency-Key` for a different request.                                                     |
| `THROTTLED`                   | 429    | Wait the seconds in the `Retry-After` header. See [limits](/api/limits/).                                |
| `INTERNAL`                    | 500    | A problem on Looma's side. Send the request again in a few seconds.                                      |

An id that doesn't exist, or that belongs to another organization, isn't an error: the object is `null`.

## Problems with what you sent

A mutation can run and still refuse a value, such as a member who left. It then changes nothing and says
why in `userErrors`. Ask for them in every mutation:

```json
{
  "data": {
    "conversationUpdate": {
      "conversation": null,
      "userErrors": [
        {
          "field": "assigneeId",
          "message": "not a member of this organization"
        }
      ]
    }
  }
}
```

## Send a request again safely

If your connection drops, you can't know whether a mutation ran. Send an `Idempotency-Key` header with
it: any text that is unique to that one change, such as an order number.

```text
Idempotency-Key: order-1001-replacement
```

Then send exactly the same request with the same key. For 24 hours, Looma gives you the first answer
again and changes nothing, so a customer never gets a reply twice. The answer has the header
`Idempotent-Replayed: true`.

[`messageCreate`](/api/mutations/message-create/) always needs the header. The other mutations accept it.

## If it keeps failing

Every answer has a `Looma-Request-Id` header. Log it. If `INTERNAL` errors continue, send that id to Looma so
we can find the request.
