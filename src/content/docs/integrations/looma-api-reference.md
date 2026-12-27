---
title: Looma API reference
description: Every field, limit, answer and error of the Looma API, which custom integrations use to send customers and conversations to Looma.
sidebar:
  order: 12
---

A custom integration sends customers and conversations to Looma with one `POST` request, in JSON, signed
in with a key. To create the key and send a first request, see
[Build a custom integration](../build-a-custom-integration/).

## The request

Send a `POST` request to the address on your integration's page, with these headers:

| Header          | Value                            |
| --------------- | -------------------------------- |
| `Authorization` | `Bearer`, a space, then your key |
| `Content-Type`  | `application/json`               |

The body is a JSON object. Looma ignores fields it doesn't know.

| Field      | Required | What to put in it                                                         |
| ---------- | -------- | ------------------------------------------------------------------------- |
| `batch_id` | Yes      | Your own id for this request, up to 200 characters, without personal data |
| `records`  | Yes      | 1 to 1,000 records, each a customer or a conversation                     |
| `version`  | No       | `1`                                                                       |

## A customer

| Field         | Required                  | What to put in it                    |
| ------------- | ------------------------- | ------------------------------------ |
| `kind`        | Yes                       | `customer`                           |
| `external_id` | One of these two, or both | Your own id for the customer         |
| `email`       | One of these two, or both | The customer's email address         |
| `name`        | No                        | Used when Looma creates the customer |

Looma looks for the customer by `external_id`, then by `email`, and creates one if it finds none.

## A conversation

| Field          | Required | What to put in it                                               |
| -------------- | -------- | --------------------------------------------------------------- |
| `kind`         | Yes      | `conversation`                                                  |
| `external_key` | Yes      | Your own id for the conversation                                |
| `messages`     | Yes      | At least one message                                            |
| `customer`     | No       | An object with the customer's `external_id`, `email` and `name` |
| `subject`      | No       | Used when Looma creates the conversation                        |

If Looma has never seen the customer's `external_id`, send the customer too, or add the `email`.
Otherwise it skips the conversation.

## A message

| Field         | Required | What to put in it                                                          |
| ------------- | -------- | -------------------------------------------------------------------------- |
| `body`        | Yes      | The text of the message                                                    |
| `sender`      | No       | `customer` (used when you leave it out), `user` for your team, or `system` |
| `external_id` | No       | Your own id for the message, so Looma can tell which ones it has           |
| `sent_at`     | No       | When it was sent, such as `2026-10-02T14:00:00Z`                           |

Send an `external_id` for each message if you can. Without one, Looma compares the sender, the time and
the text.

## Answers

| Status | What it means                                                                                   |
| ------ | ----------------------------------------------------------------------------------------------- |
| `202`  | Looma received the request and adds its records moments later.                                  |
| `200`  | You sent this request before, and Looma has already added it. The answer says what was skipped. |

If you send a request again and the answer is `202` with `"status": "failed"`, Looma couldn't add it.
Send the data again with a new `batch_id`.

## Errors

An error has a code and a message, such as:

```json
{
  "error": {
    "code": "invalid_batch",
    "message": "invalid batch: records[3].messages[0]: body is required"
  }
}
```

| Status | Code                | What to do                                                                    |
| ------ | ------------------- | ----------------------------------------------------------------------------- |
| `400`  | `invalid_batch`     | Correct the field that the message names.                                     |
| `401`  | `unauthorized`      | Check the key. It may be missing, mistyped, deleted or out of date.           |
| `403`  | `source_paused`     | Ask an admin to resume the integration, then send the same request.           |
| `404`  | `not_found`         | Use `POST` and the exact address on the integration's page.                   |
| `409`  | `batch_id_conflict` | This `batch_id` was used for different data. Use a new one.                   |
| `410`  | `source_revoked`    | The integration was revoked. Ask an admin to create a new one.                |
| `413`  | `payload_too_large` | Split the request into smaller ones.                                          |
| `429`  | `rate_limited`      | Wait for the seconds in the `Retry-After` header, then send the same request. |
| `503`  | `temporary_failure` | Wait for the seconds in the `Retry-After` header, then send the same request. |

## Limits

| Limit                | Value                                |
| -------------------- | ------------------------------------ |
| Size of a request    | 1 MiB                                |
| Records in a request | 1,000                                |
| Length of an id      | 1,000 characters (`batch_id`: 200)   |
| Requests             | 10 a second, with bursts of up to 20 |

Each integration has its own limit, shared by all its keys.
