---
title: Turn off or delete an integration
description: Turn the chat widget or an API integration off for a while, or delete any integration from its page. Your conversations and customers stay in Looma.
sidebar:
  order: 12
---

Turn an integration off when you want it back later. Delete it when you don't.

## Before you start

- You need the admin role. Other members see that only an admin can do it.

## Turn it off for a while

The chat widget and API integrations have a switch at the top of their page.

1. Click **Integrations** in the sidebar, then choose the integration.
2. Turn off **Chat on** or **Integration on**.

| Integration | While it's off                                             | What Looma keeps                        |
| ----------- | ---------------------------------------------------------- | --------------------------------------- |
| Chat widget | Your site shows no chat. The snippet can stay on your site | The key, allowed origins and appearance |
| API         | Looma refuses its requests and sends it no webhooks        | The tokens, webhooks and settings       |

Turn the switch on again to use it as before. Looma doesn't send the webhooks it skipped in the meantime.

## Delete it

1. Click **Integrations** in the sidebar, then choose the integration.
2. Under **Connection**, click **Delete integration**. For a Shopify store, open the **Looma app** tab
   first.
3. Read what stops, what stays, and what is left for you to do.
4. Click **Delete integration**.

The integration leaves the **Integrations** page. Your conversations and customers stay, and each
conversation still shows where it came from.

:::caution
Deleting can't be undone. You can add the same store, address or account again, but you set it up from
the start, and an API integration needs new tokens.
:::

## What to do after

Some integrations need a step outside Looma:

- **Support inbox**: turn off forwarding at your email provider. Until you do, new emails are sent to an
  address Looma no longer reads.
- **Shopify**: uninstall the Looma app in Shopify. That also takes the chat off your store, unless you
  pasted its snippet into your theme.
- **Chat widget**: remove the snippet from your site.

Deleting a Shopify store ends its link to your customers. Everyone who wrote to you stays, with their
conversations. After you uninstall the app, Looma also deletes the store's orders and the customer
details that came from Shopify, unless another Looma app is on the store.

## If a connection needs attention

When an app is removed on the other side, such as in Shopify or Slack, the connection says **Needs
attention**. Open it, then click **Set up again** or delete it.
