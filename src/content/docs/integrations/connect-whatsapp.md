---
title: Connect WhatsApp
description: Admins connect a WhatsApp number through their own Meta app, so customers' WhatsApp messages become conversations your team answers in Looma.
sidebar:
  order: 9
---

Admins connect a WhatsApp number from the WhatsApp setup page. Your customers' messages then arrive in your inbox, and your team answers them there. The connection uses an app that you own on Meta's site, and the setup page walks you through each step.

## Before you start

- You need the admin role in Looma.
- You need a Facebook account and a Meta business portfolio.
- You need a phone number for WhatsApp that can receive a text or a call from Meta.
- You need a payment method for Meta. See [What Meta charges](#what-meta-charges).

:::caution[Don't use your personal number]
A number can be in one place only. Once it is connected to Looma, it can't be used in the WhatsApp or WhatsApp Business app on a phone. Calls and text messages to the number aren't affected. Use a number that isn't in either app.
:::

To open the setup page, click **Integrations** in the sidebar, then **Add connector**, and choose **WhatsApp**. You can leave and come back in the same browser, and you continue where you stopped.

## 1. Create a Meta app

1. Open your apps on Meta for Developers with the link in the step, and click **Create app**.
2. Name it **Looma**, choose the use case **Connect with customers through WhatsApp**, and connect it to your business portfolio.
3. In Looma, click **I created the app**.

Keep the app. Deleting it disconnects WhatsApp from Looma.

## 2. Add your number to WhatsApp

1. In the app, open **Use cases**, click **Customize** next to **Connect with customers through WhatsApp**, and continue.
2. Under **Step 2. Production setup**, register your phone number and confirm it with the code Meta sends you.
3. In Meta's business settings, open **Messaging accounts**, choose your account and add a payment method.
4. In Looma, click **The number is ready**.

## 3. Give Looma the app's credentials

1. In the app's **App settings**, **Basic**, copy the **App ID** and the **App secret** into Looma.
2. In Meta's business settings, open **System users** and add a system user with the **Admin** role.
3. Click **Assign assets**, and give it full access to the app and to your WhatsApp account.
4. Click **Generate token** for the app, choose **Never** as the expiry, and check the permissions listed in the step.
5. Paste the token in Looma and click **Save credentials**.

If you made a mistake, open the step again. The App ID is shown, and the App secret and token stay hidden. Type a new one to replace it.

## 4. Publish the app

Meta sends Looma your customers' messages only once the app is published.

1. In the app's **App settings**, **Basic**, enter your store's **Privacy policy URL** and choose a category.
2. Under **User data deletion**, choose **Data deletion callback URL**, paste the URL that Looma shows in the step, and save.
3. In the app's left menu, open **Publish** and publish the app.
4. In Looma, check **I published the app**.

## 5. Choose your number and verify

1. Choose the number to connect.
2. If Meta asks for the number's two-step verification PIN, enter its six digits.
3. Click **Verify and connect**. This can take up to a minute.

## 6. Receive the first message

Send a WhatsApp message to the number from another phone. It appears in your inbox as a conversation.

## Reply within 24 hours

WhatsApp lets you write freely for 24 hours after the customer's last message. In the last 2 hours, the conversation shows how long is left.

After 24 hours, WhatsApp only delivers a template it has approved. When the customer answers, you can write freely again.

### Send a template

1. Open the conversation and click **Choose a template**.
2. Choose the template, and fill in its blanks.
3. Check what the customer gets, then click **Send template**.

You write templates in Meta's WhatsApp Manager. Use the category **Utility** and text only. Meta usually approves one within a day, and it then appears in Looma.

## Photos, videos and files

- **From customers:** photos, voice messages and videos open in the conversation. Meta keeps a file for about 7 days. After that, Looma says it is no longer available, so download what you need to keep.
- **To customers:** you can attach one file to each reply. See [Attach files to a reply](../../inbox/attach-files-to-a-reply/).

## What Meta charges

Looma doesn't charge for WhatsApp messages. Meta charges your own WhatsApp account:

- Your first 1,000 replies each month are free. Without a payment method, Meta stops your replies there.
- Meta charges for replies after that, and for templates.

Meta sets these prices and can change them.

## If a reply isn't delivered

The message says why and what to do, for example to add a payment method. If the connection itself stops, see [When an integration stops working](../when-an-integration-stops-working/).
