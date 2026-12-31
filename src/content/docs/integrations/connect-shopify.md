---
title: Connect your Shopify store
description: Admins connect a Shopify store from the setup page, including the app's distribution, its access to customer data and its IP allowlist.
sidebar:
  order: 7
---

Admins connect a store from the Shopify setup page. Looma creates its own app in your Shopify account, and you do the steps that Shopify leaves to you. Once the store is connected, your team sees a customer's orders next to their conversation.

## Before you start

- You need the admin role in Looma.
- You need a Shopify account that can develop apps and install them on the store.
- Shopify may ask for your passkey, so use a device where you can sign in with it.

To open the setup page, click **Integrations** in the sidebar, then **Add connector**, and choose **Shopify**. Looma marks each step done as you go.

You can leave and finish later. Until the app is installed on a store, **Integrations** shows it as **Setup not finished**: click **Finish setup** to continue where you stopped. If you no longer want it, click **Cancel this setup** at the bottom of its setup page. The app stays in your Shopify account until you delete it there.

## 1. Let Looma create its app

1. Name the app, up to 30 characters. Shopify and Looma both show this name, so you can tell your apps apart. You can change it later.
2. Choose what Looma may do. Looma always reads your orders and customers. **Change orders** and **Read products** are optional, and you can change them later.
3. Click **Create the app**, then **Sign in to Shopify**.
4. Check that Shopify shows the same code as Looma, and approve.
5. Under **Which organization is your store in?**, open the list and choose the organization your store belongs to. Each organization shows its store addresses, so you can find yours even if you don't know the organization's name. To narrow the list, type part of an organization's name or of a store address. If you have only one organization, Looma chooses it for you.
6. Click **Create the app**. Looma creates nothing until you click, so you can change your choice first. If Shopify refuses to create the app there, Looma tells you and you can choose again. To use that organization, ask its owner to let you develop apps.

An organization with many stores shows two of them and the number of others. Shopify lists only the 250 newest stores of an organization, so an older store may not come up in a search. Search for the organization's name instead.

**Chose the wrong organization?** Until a store is connected, you can click **Switch organization** at the bottom of the setup page. The setup starts again from this step, and Looma keeps the app's name and your choices. The app already created stays in the first organization until you delete it there. If the right organization isn't in the list, click **Use another account** and sign in with the Shopify account it belongs to.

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

If you have no **Install on your store** button, open the app in your Dev Dashboard and click **Install app** on its **Installs** card. If your store isn't in that list, the app may be in another organization than your store: use **Switch organization**.

Looma shows "Your store is connected." If Looma doesn't open after the install, open the app from **Apps** in your Shopify admin, under the name you gave it, to finish.

## Connect another store

An install link works for one store, or for the stores of one Plus organization.

- **Another store of the same Plus organization**: open a connected store in **Integrations**, and on the **Stores** tab click **Install on another store**.
- **Any other store**: add a new Shopify integration. Click **Integrations**, then **Add connector**, and choose **Shopify**. Give its app its own name.

## Change the app's name or access

Open the store in **Integrations**, then the **Looma app** tab. Change the name or what Looma may do, and click **Save**. It applies to every store that uses the app. Each store has to approve any access you add.

## If two Looma apps are on one store

Both keep working, and each order and customer counts once. The store says **Needs attention**, because it can show the chat twice, and one app can lose its Shopify sign-in while the other goes on.

We suggest keeping one. [Delete the integration](../turn-off-or-delete-an-integration/) you don't need, then uninstall its app in Shopify. The store stays connected through the other app, and your customers and conversations stay.

## Choose whether the store helps improve Looma's AI

After a store is connected, Looma asks admins "Can this store's conversations help improve Looma's AI?" The store's conversations are left out until an admin answers **Yes, use them**. You can change the answer on the store's page at any time.

## Set it up by hand

To make the app yourself, click **Set it up by hand** on the setup page and follow its steps. The app needs the same access to customer data: in the Dev Dashboard, open the app, then **Settings**, and under **Protected customer data access** click **Manage**.

## What happens next

You can now [add Looma's chat to your store](../add-the-chat-to-shopify/).
