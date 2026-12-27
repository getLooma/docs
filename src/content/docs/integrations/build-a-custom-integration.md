---
title: Build a custom integration
description: Connect your own helpdesk, CRM or app to Looma. Your code sends customers and conversations to the Looma API with a key that an admin creates.
sidebar:
  order: 11
---

If Looma has no integration for a system you use, connect it yourself with the Looma API. An admin
creates a **Custom integration** and gets a key. Your code then sends customers and conversations to
Looma, and they appear in your inbox like any others.

The API only receives data. It doesn't read data from Looma, and replies written in Looma aren't sent
to your system.

## Before you start

- You need the admin role to create the integration and its keys.
- You need a developer who can write code that runs on your server.

## Create the integration

1. Click **Integrations** in the sidebar, then **Add connector**.
2. Click **Custom integration**.
3. Type a name, such as the name of your helpdesk, and click **Create integration**.
4. Click **Copy key** and store the key with your server's secrets. Looma shows it only once.
5. Copy the address to send requests to, shown under the key.

:::caution
Anyone who has the key can add data to your organization. Never put it in a web page, an app or a code
repository. If it leaks, delete it on the integration's page.
:::

## Send a first request

Looma shows this example in curl, JavaScript, Python and Go, with your address and key filled in:

```sh
curl "your-address" \
  -H "Authorization: Bearer your-key" \
  -H "Content-Type: application/json" \
  -d '{
    "batch_id": "helpdesk-0001",
    "records": [
      {
        "kind": "customer",
        "external_id": "cust-123",
        "email": "jane@example.com",
        "name": "Jane Doe"
      },
      {
        "kind": "conversation",
        "external_key": "conv-4521",
        "subject": "Order arrived damaged",
        "customer": { "external_id": "cust-123" },
        "messages": [
          {
            "external_id": "msg-1",
            "sender": "customer",
            "body": "The mug inside the box is broken.",
            "sent_at": "2026-10-02T14:00:00Z"
          }
        ]
      }
    ]
  }'
```

Looma answers `202` when it has received the request, and adds the records moments later. The
integration's page lists it under **Recent requests**, with what was added and what was skipped.

## Send new messages

Send the conversation again under the same `external_key` and with a new `batch_id`. Looma adds only the
messages it doesn't have yet, so you can send the whole conversation or only its new messages.

## Send a request again safely

The `batch_id` is your own id for one request. Use a new one each time you send new data, and don't put
personal data in it.

If a request times out, or Looma answers `429` or `503`, send exactly the same request again, with the
same `batch_id`. Looma never adds it twice.

## Pause, change keys or stop

An admin does this on the integration's page:

- **Create key** adds a key. The others keep working.
- **Rotate key** gives you a new key. The others stop working after 24 hours, so you have time to
  switch.
- **Pause** refuses requests until you click **Resume**. Every key is kept.
- **Revoke integration** stops every key for good. The customers and conversations it sent stay in
  Looma.

## If something was skipped

Looma skips a record it can't use and adds the rest. The page shows the reason:

| Reason             | How to fix it                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| `unknown_customer` | The conversation names a customer Looma doesn't know. Send the customer first, or add their email. |
| `invalid_email`    | Send a plain address, such as `jane@example.com`.                                                  |
| `too_long`         | An id is longer than 1,000 characters. Shorten it.                                                 |
| `contains_nul`     | Remove the null character (U+0000) from the text.                                                  |

Send the corrected record in a new request, with a new `batch_id`.

For every field, limit and error, see the [Looma API reference](../looma-api-reference/).
