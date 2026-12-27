---
title: Check the status of your connections
description: The Integrations page shows each connection with one status in plain words, and a Shopify store's page lets an admin try again when updates failed.
sidebar:
  order: 10
---

The **Integrations** page lists your connections, each with one status: **Working**, **Needs attention**, **Setup not finished**, **Paused**, **Turned off** or **Disconnected**. When something needs your team, the connection says what and links to where you fix it.

## Read a connection

Each connection shows:

- the connector's name, such as Shopify, Slack or Support inbox;
- the account under it: the store's domain, the Slack workspace, the name of an API source, or the address your team uses for the Support inbox;
- its status, and when something last arrived;
- a sentence and a link, when something needs your team.

Connections that need attention come first, then those whose setup isn't finished, then the others, and **Disconnected** connections last. The order doesn't change while the page is open. Reload the page to see the new order.

## What each status means

| Status                 | What it means                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------- |
| **Working**            | The connection is set up and Looma receives from it.                                  |
| **Needs attention**    | Looma lost its access, or couldn't read something. Follow the link on the connection. |
| **Setup not finished** | A required step is left. Click **Finish setup** to continue where you stopped.        |
| **Paused**             | The connection is paused.                                                             |
| **Turned off**         | You turned off the chat widget. It stays listed so you can turn it on again.          |
| **Disconnected**       | The connection was removed.                                                           |

A connection that has an open customer data request shows **Data request**.

## When Looma couldn't read a store's updates

If Shopify sent updates that Looma couldn't read, the store's page shows a notice. It says how many updates, since when, and what may be missing or out of date in Looma, such as orders or refunds. The store's page no longer lists every event it sent.

1. Click **Integrations** in the sidebar, then choose your store.
2. In the notice, click **Try again**. You need the admin role. Other members see that an admin can do it.
3. Wait a few minutes. The notice says Looma is reading the updates again, and you can leave the page.

You don't need to change anything in Shopify. When Looma has read the updates, the notice goes away.

If trying again doesn't help, the notice offers **Contact support**, because the problem is then on Looma's side. If an update is a privacy request about a customer's data, the notice says so, because such requests have a legal deadline.

## What happens next

To add a connection, click **Add connector**. For a store, see [Connect your Shopify store](../connect-shopify/).
