---
title: API versions
description: Choose the version of the Looma API your integration uses on its page in Looma. The address stays the same, and each version works for a year or more.
sidebar:
  label: Versions
  order: 5
---

You choose the version of the API on your custom integration's page. The address and your code's
requests stay the same, so nothing changes until you decide to switch.

A version is named after the quarter it belongs to, such as `2027-01`. It never loses a field while it
is supported, and it is supported for at least 12 months. New fields can be added to it, so ignore any
field your code doesn't know.

## Switch to a newer version

The integration's page and the list of integrations show which version each one uses, and when a newer
one is available.

1. Read what the version changes in the [API changelog](/api/changelog/). A breaking change says what to
   do.
2. Test your code against it. Add this header to a request, and only that request uses the version:

   ```text
   Looma-API-Version: 2027-01
   ```

3. On the integration's page, click **Change** next to **API version**, and choose the version.

The switch applies to every token of the integration from the next request, and to its webhooks. You can
switch back in the same way.

Every answer has a `Looma-API-Version` header with the version it used.

## When a version ends

Looma warns you on the integration's page from 90 days before. If you do nothing, the integration moves
to the oldest version that still works. Requests don't stop, but a field may have changed.
