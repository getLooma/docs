---
title: Tokens and access
description: Create an access token for each system that uses the Looma API, give it only the access it needs, and revoke it when it leaks.
sidebar:
  order: 4
---

Your code signs in with an access token, which an admin creates on the API integration's page. A
token reaches only your organization's data, and only the kinds of data you choose.

Send it in the `Authorization` header of every request:

```text
Authorization: Bearer looma_sk_...
```

## Choose the access

| Access        | Read                                                                             | Read and write                                                      |
| ------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Conversations | Conversations, messages, tags and analyses, with the name of who wrote a message | Also reply, add notes, and change a conversation's details and tags |
| Customers     | A customer's id, metafields and metaobjects, and how each integration knows them | Also send customers, and set or define metafields and metaobjects   |
| Issues        | Issues and their status                                                          | Also change an issue's status and owner                             |
| Members       | The names, email addresses and roles of your team                                | Not available                                                       |

Each page of the reference says which access it needs. A query that asks for more than the token has is
refused with `ACCESS_DENIED`, and the answer names the access that is missing.

A token's access can't change. To give a system more, create another token and revoke the old one.

## Keep tokens safe

- **One token per system.** You can then revoke one without stopping the others.
- **The least access.** A report that only reads issues needs only that.
- **Only on your server.** Never put a token in a web page, an app or a code repository.
- **An end date.** A token lasts 1 year unless you choose 90 days, 30 days or no end date.

Looma keeps no copy of a token that anyone can read. If you lose one, create another.

## Replace a token

1. Create a new token with the same access.
2. Give it to your system and check that its requests work.
3. Check **Last used** under the old one. When nothing uses it anymore, open its **⋯** menu and click
   **Revoke**.

A revoked token stops working at once. If a token leaks, revoke it first and replace it after.

## Turn off or delete the integration

Turn off **Integration on** at the top of the integration's page to refuse every request and stop its
webhooks for a while. Its tokens, webhooks and settings are kept, and work again when you turn it on.

**Delete integration**, under **Connection**, stops them for good. See
[Turn off or delete an integration](/integrations/turn-off-or-delete-an-integration/).
