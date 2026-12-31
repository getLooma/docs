---
title: Connect your Shopify store
description: Admins connect a Shopify store from the setup page, including the app's distribution, its access to customer data and its IP allowlist.
sidebar:
  order: 7
---

Admins connect a store from the Shopify setup page. Looma creates its own app in your Shopify account, one for each Shopify integration, and you do the steps that Shopify leaves to you. Once the store is connected, your team sees a customer's orders next to their conversation.

## Before you start

- You need the admin role in Looma.
- You need a Shopify account that can develop apps and install them on the store.
- Shopify may ask for your passkey, so use a device where you can sign in with it.

To open the setup page, click **Integrations** in the sidebar, then **Add connector**, and choose **Shopify**. Looma marks each step done as you go. You can leave and come back: if an app's setup is unfinished, **Shopify** resumes it instead of starting another.

## 1. Let Looma create its app

1. Name the app. The default is **Looma**. Shopify and Looma show this name, so you can tell your apps apart. Use one line of 1 to 30 characters that no other Looma app of your organization has. You can rename the app later from the integration.
2. Choose what Looma may do. Looma always reads your orders and customers. **Change orders** and **Read products** are optional, and you can change them later.
3. Click **Create the app**, then **Sign in to Shopify**.
4. Check that Shopify shows the same code as Looma, and approve.
5. If your account has several Shopify organizations, choose the one to create the app in.

Keep the app in Shopify. Deleting it disconnects your stores.

## 2. Choose the app's distribution

1. Open the Looma app in your Dev Dashboard with the link in the step, and find **Distribution**.
2. Choose **Custom distribution**. Shopify doesn't let you change this later.
3. Enter your store's `myshopify.com` domain. To install on several stores of a Shopify Plus organization, also check **Allow multi-store install for one Plus organization**.
4. Click **Generate link**, copy the link, paste it in Looma, and click **Save the link**.

If you see an **Installs** card and no **Distribution**, the app belongs to your store's own organization and needs no link. Click **I see Installs instead**.

## 3. Give the app access to customer data

Shopify requires this for custom apps created since 2026-12-10. Without it, Shopify refuses Looma's settings for the app.

1. Click the link to the app's customer data page in Shopify.
2. Select **Customer data** (level 1), then all four fields under level 2: **First and last name**, **Email**, **Phone number** and **Address**.
3. Click **Request access**. Shopify gives it right away.
4. Back in Looma, click **I requested access**.

Looma checks with Shopify and finishes setting up the app, which can take a few minutes. The step is then done. If Looma says "Shopify still refuses the access", check that you requested it for this app and for all four fields, then click **I requested access** again.

## 4. Restrict the app to Looma's addresses

This step is required. The app's access then works only from Looma.

1. Click **Copy the addresses**.
2. Open the Looma app in your Dev Dashboard, then **Settings**.
3. In the **IP allowlist** section, click **Create policy**. If the app already has a policy, open that one.
4. Click **Add rule**, paste the addresses, then click **Add rule** again.
5. At the top, change **Not enforced** to **Enforced**.
6. Click **Save**, then **Create policy**.
7. Back in Looma, click **I added the addresses**.

## 5. Install it on your store

1. Click **Install on your store**.
2. Choose the store and approve the install.

Looma shows "Your store is connected." If Looma doesn't open after the install, open **Looma** from **Apps** in your Shopify admin to finish.

## Add another store

An install link works for one store, or for the stores of one Shopify Plus organization. To add another store of the same Plus organization, open the app's section on its integration page. It lists the app's stores, five a page, and has the link to install the app on another store. For any other store, add a new Shopify integration with its own app.

## If two Looma apps are installed on one store

Both apps keep working, and Looma counts the store's orders and customers once. The store says **Needs attention**, and a banner names the apps and explains that one is enough. Remove the one you don't need. The other keeps the store, its orders and its customers.

## Choose whether the store helps improve Looma's AI

After a store is connected, Looma asks admins "Can this store's conversations help improve Looma's AI?" The store's conversations are left out until an admin answers **Yes, use them**. You can change the answer on the store's page at any time.

## Set it up by hand

To make the app yourself, click **Set it up by hand** on the setup page and follow its steps. The app needs the same access to customer data: in the Dev Dashboard, open the app, then **Settings**, and under **Protected customer data access** click **Manage**.

## What happens next

You can now [add Looma's chat to your store](../add-the-chat-to-shopify/).
