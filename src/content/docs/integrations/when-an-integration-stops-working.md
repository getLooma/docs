---
title: When an integration stops working
description: Looma emails your admins once when a connection stops working and shows a notice until it's fixed. Find what each alert means and how to fix it.
sidebar:
  order: 12
---

Looma tells your admins when a connection stops working and someone has to fix it. Admins get one email for each problem, and see a notice at the top of Looma until it's fixed. Both have a button that opens the page where you fix it.

## Before you start

- You need the admin role to see the notice and to fix a connection.
- You may also need access to the other service, such as your Shopify admin, your mailbox or the place where your domain is managed.

## Fix a connection

1. Click the button in the email or the notice, such as **Reconnect HubSpot** or **Check forwarding**.
2. Follow the steps on the page that opens. The table below says what to look for.
3. Go back to **Integrations**. The connection shows **Working**, and the notice goes away within a minute.

| The alert says                              | What happened                                                                           | What to do                                                                                        |
| ------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| A connection **stopped working**            | The service refused Looma's access, or the connection was removed on the service's side | Connect it again from its page. What's already in Looma stays.                                    |
| A Shopify store **stopped working**         | The store's app was uninstalled, or it doesn't accept Looma's IP addresses              | Follow the store's page: reconnect the store, or add the addresses it lists to the app in Shopify |
| **Your Shopify sign-in ended**              | Shopify ended the sign-in Looma uses to update its app in your account                  | Sign in to Shopify again. Your stores keep working for now.                                       |
| **Customers' emails stopped arriving**      | Forwarding from your support address was probably turned off or changed                 | See [When customers' emails stop arriving](#when-customers-emails-stop-arriving)                  |
| Replies from your domain **may not arrive** | DNS records that let Looma send from your domain are missing or changed                 | See [When replies may not arrive](#when-replies-may-not-arrive)                                   |
| Looma **stopped sending webhooks**          | Your system's address kept failing                                                      | Fix the address, then turn the webhook on again. See [Webhooks](../../api/webhooks/).             |

## When customers' emails stop arriving

If your support address usually gets email and then gets none for three days, Looma sends one test email to it. If the test doesn't come back within two hours, Looma alerts you. The test arrives in your mailbox too, and you can ignore it.

1. Click **Integrations** in the sidebar, then choose **Support inbox**.
2. Under **Forwarding**, choose your email provider and check that each step is still in place. A changed password, a new mailbox rule or a removed forwarding address can stop it.
3. Click **Send another test**. When the test comes back, the problem is fixed.

Emails that customers sent in the meantime are still in your own mailbox if forwarding keeps a copy there. Looma doesn't fetch them, so answer them from there.

## When replies may not arrive

Looma checks your sending domain once a day, and again an hour later when a check fails. It alerts you after two failed checks in a row.

1. Click **Integrations** in the sidebar, then choose **Support inbox**.
2. Under **Send replies from your address**, compare the records with those where your domain is managed. Put back the ones that are missing or different.
3. Click **Check now**. A DNS change can take a few hours to be seen.

## Choose who is told

By default, every admin is emailed, and your Slack and Discord channels get a message. To change this, go to **Settings → Notifications** and find the **Integration problems** row on the **Team** tab. An email about a broken Slack, Linear or Discord channel opens the **Channels** tab. See [Choose who gets notification emails](../../team/email-notifications/).

## What Looma doesn't alert you about

- Something a member did on purpose, such as deleting an integration or turning it off.
- A short failure. Looma tries again by itself, and sends nothing if the problem is fixed within five minutes.
- A support address that gets little email. Looma can't tell silence from a problem there. You can click **Send another test** at any time.
- An API integration your own system stopped calling.

## Related

- [Check the status of your connections](../check-connection-status/)
- [Turn off or delete an integration](../turn-off-or-delete-an-integration/)
