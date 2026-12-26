---
title: Connect your Shopify store
description: Admins connect a Shopify store in five steps, including giving Looma's app access to customer data, so orders and customers appear in Looma.
sidebar:
  order: 10
---

Admins connect a store from the Shopify setup page in **Integrations**. Looma creates its app in your Shopify account, and you do the steps only the store owner can do in Shopify. The result is a connected store whose customers and orders show in Looma.

## Before you start

- You need the admin role in Looma.
- You need access to the Shopify organization and store you want to connect.

## Connect the store

The setup page shows each step in order and marks it done by itself. If you leave, you resume where you stopped.

1. **Let Looma create its app.** Choose what Looma may do besides reading orders and customers: **Change orders** and **Read products**. Both are checked at first. Start the app, then open the link the page shows and enter the code in Shopify.
2. **Choose the app's distribution.** In Shopify, choose custom distribution for the store, generate the install link and paste it into Looma. If the app has an **Installs** card instead of a Distribution page, say so instead.
3. **Give the app access to customer data.** See the steps below.
4. **Restrict the app to Looma's addresses.** Copy Looma's addresses with **Copy the addresses**, add them to the app's IP allowlist in Shopify, then confirm in Looma.
5. **Install the app on your store.** Open the install link and approve the app. The page shows the store as connected without a reload.

## Give the app access to customer data

Shopify asks this of every custom app created since 2026-12-10. Without it, Shopify refuses to set up Looma's app, and the page can't move on.

1. Click the link to the app's customer data page in Shopify. Or, in the Dev Dashboard, open the app, then **Settings**, and under **Protected customer data access** click **Manage**.
2. Select **Customer data** (level 1). Then select all four fields under level 2: **First and last name**, **Email**, **Phone number** and **Address**.
3. Click **Request access**. Shopify gives the access right away, and may ask for your passkey.
4. Back in Looma, click **I requested access**. Looma sets the app up again without a new sign-in.

The step completes by itself once Shopify accepts the app. If Shopify still refuses, Looma says "Shopify still refuses the access. Check that it is requested for this app, then try again." Check that the access is requested for this app, then click **I requested access** again. An app that already has the access passes this step by itself.

If setting up the app fails for another reason, the step shows Shopify's reason and a link to the app. Click **Try again**.

## Set it up by hand

Click **Set it up by hand** on the setup page to create the app yourself in Shopify. The same customer data access applies: request it in the app's **Settings**, under **Protected customer data access**, with the same selections as above.

## What happens next

Once the store is connected, the page lists it. It also offers the install link for another store and **Create another app**.
