---
title: Add Looma's chat to your Shopify store
description: Admins set up the chat for a connected Shopify store, then switch on Looma chat under App embeds in the theme editor. No code to paste.
sidebar:
  order: 8
---

Admins add Looma's chat to a connected Shopify store from the Shopify setup page: click **Set up the chat**, open the theme editor, and save. You paste no code. Nothing shows on the store until you save in the theme editor.

## Before you start

- You need the admin role. Other members see "An admin can set up the chat."
- Your Shopify store is [connected to Looma](../connect-shopify/) through the Looma app. If the step says "Install the app on your store first.", finish the earlier steps on the page.
- Your theme supports **App embeds**. If it doesn't, use the [snippet](../add-the-chat-widget/) instead.

## Set up the chat

1. Click **Integrations** in the sidebar, then **Add connector**, and choose **Shopify**. The setup page opens, also when your store is already connected.
2. In the step **Add the chat to your store**, find your store and click **Set up the chat**.
3. Wait while Looma adds the chat to the app in Shopify. The page says this takes about a minute. If it stops, click **Try again**.

Looma turns your chat widget on and prepares the app. When a store connects, Looma does this by itself, so you may find it ready. If a member had switched the chat widget off, **Set up the chat** turns it on again.

:::note
Your store is always allowed to show the chat, so you don't add its address to the chat widget's **Allowed origins**.
:::

## Switch it on in your theme

1. Click **Open the theme editor**. **Looma chat** is already switched on under **App embeds**.
2. Click **Save**. The chat now shows on your store.
3. Click **View your store** and check that the **Chat** button appears.

Looma can't see your theme, so the step counts as done once Looma's side is ready. Check the store yourself.

## Customers who are signed in to your store

A customer who is signed in to your Shopify store skips the name and email form in the chat. Their conversations appear in Looma under their Shopify customer, with their orders. A customer without a name shows as their email address. You set up no sign-in key and write no code.

- A customer who isn't signed in starts the chat as your widget's **Name and email before the chat** setting says.
- If Looma can't recognize a signed-in customer, they start the same way.
- When a customer signs out of your store, their chat closes on that device too.
- If **Order status** is on, the AI [answers questions about their orders](../../ai/ai-answers-in-chat/) without asking them for a code.

### Approve the permission

A store you connect now approves this when you install the app. A store you connected earlier approves it once:

1. Click **Integrations** in the sidebar, then choose your store. Under **What Looma may do**, the page says if the store hasn't approved **Recognize signed-in customers in the chat**.
2. Click **Open the store's apps**.
3. In Shopify, open **Looma** and approve the update.

Until then the store stays connected and the chat works as before, but it doesn't recognize signed-in customers.

## Turn AI on or off for the store's chat

Open the store under **Integrations** and use **AI for this connector**. It covers this store's chat only. See [Turn AI on or off](../../ai/turn-ai-on-or-off/).

## Turn the chat off

In the theme editor, switch **Looma chat** off under **App embeds** and save.

## If the chat can't be added through the app

If the step says "The chat cannot be added through the app on this server yet.", use the snippet on the chat widget's page. See [Add the chat widget to your website](../add-the-chat-widget/).

## What happens next

Chats from your store arrive in your inbox as conversations. See [Chat widget conversations](../chat-widget-conversations/), and [Manage the chat widget](../manage-the-chat-widget/) to change its settings.
