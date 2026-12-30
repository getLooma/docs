---
title: API limits
description: Each request to the Looma API costs points for what it reads. Points come back every second, and the answer says how many you have left.
sidebar:
  label: Limits
  order: 6
---

Each request costs points for what it asks for, not for how often you ask. Your organization has a budget
of points that fills up again every second. Its size depends on your plan.

| Plan    | Points your organization holds | Points it gets back |
| ------- | ------------------------------ | ------------------- |
| Free    | No API                         | No API              |
| Starter | 2,500                          | 125 per second      |
| Growth  | 5,000                          | 250 per second      |
| Scale   | 10,000                         | 500 per second      |

All your tokens share that budget. One token can hold up to 2,000 points and gets back 100 per second. On
Scale, one token can hold up to 4,000 and gets back 200 per second.

An admin sees your organization's amounts on the API integration's page in Looma. When your plan changes,
the new amounts apply to your next request.

## What a request costs

| You ask for                                               | Points                   |
| --------------------------------------------------------- | ------------------------ |
| One object, such as a conversation or its customer        | 1                        |
| A list                                                    | `first`, times each item |
| A [mutation](/api/mutations/message-create/)              | 10                       |
| Each customer or conversation you [send](/api/send-data/) | 1                        |
| Fields of an object you already asked for                 | 0                        |

This query costs up to 100 points: 50 conversations, and a customer for each.

```graphql
{
  conversations(first: 50) {
    nodes {
      subject
      customer {
        id
      }
    }
  }
}
```

One request can cost at most 1,000 points. If yours costs more, ask for a smaller `first`, or read what
is inside each item in a second request.

## See what you used

Looma takes the most a request can cost, then gives back what it didn't use. Every answer says so:

```json
{
  "extensions": {
    "cost": {
      "requestedQueryCost": 100,
      "actualQueryCost": 24,
      "throttleStatus": {
        "maximumAvailable": 2000,
        "currentlyAvailable": 1976,
        "restoreRate": 100
      }
    }
  }
}
```

## When you reach a limit

Looma answers `429` with the code `THROTTLED` and a `Retry-After` header. Wait that many seconds, then send
the same request again.

An organization's requests run two at a time. More of them wait their turn for up to 5 seconds, so send
the next request when you have the answer to the last one.

## Size limits

| Limit                     | Value |
| ------------------------- | ----- |
| Body of a request         | 1 MiB |
| Items in a page of a list | 100   |
| Items in a list you send  | 250   |
| Messages you send at once | 1,000 |
| Levels of nesting         | 10    |
| Mutations in a request    | 1     |
