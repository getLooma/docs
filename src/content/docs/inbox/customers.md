---
title: Find a customer and their conversations
description: The Customers page lists the people who wrote to you, newest first, and each customer's page gathers their conversations, metafields and orders.
sidebar:
  order: 18
---

**Customers** in the sidebar lists the people who wrote to you, with the latest conversation first. Open a customer to see all their conversations, their metafields and their orders in one place. Any member can use it.

You don't add or import customers. They appear when they write to you.

## Who is listed

A customer is listed when they have a conversation outside Spam and you know their name, email or phone. Each row shows:

- the name, or the email or phone when there is no name;
- how many conversations they have, and how many are open;
- up to two of the metafields shown on conversations.

People who never wrote to you, such as other buyers in your store, aren't listed. A chat visitor who left no name, email or phone isn't listed either; their conversation stays in the inbox.

## Search and filter customers

1. Click **Customers** in the sidebar.
2. Type in the search box, **Name, email or phone**.
3. To narrow the list by metadata, click **Filters**, choose a field and what it must match, then click **Show customers**. You can combine up to three conditions.

To search what people wrote, use the [inbox search](../search-conversations/) instead.

Search and conditions work together. For example, if you keep a **Plan** metafield, filter on **Pro** and search "dana" to see only the Pro customers named Dana.

## Open a customer's page

Click a customer in the list, or click their name in a conversation. The page shows:

- their conversations outside Spam, newest first, each opening the conversation;
- their [metafields](../metafields/);
- the [metaobjects](../metaobjects/) they are linked to, which are read only;
- the names, emails and phones they write from, and the integration of each, under **Writes from**;
- their order history and risk, when a store is connected.

Any member can set or clear a metafield on this page, as in a conversation. Names, emails, phones and metaobjects are read only.

## Delete a customer

Any member can delete a customer from their page.

1. Click **Customers** in the sidebar, then click the customer.
2. Click **Delete customer**.
3. Read what the confirmation says goes and what stays, then click **Delete customer** again.

You can't undo it. The customer's name, email, phone, metadata and files are deleted. Their conversations stay in your inbox without personal details, and your reports don't change.

If the customer writes to you again, they appear as a new customer.

## Delete old customers automatically

Admins can have Looma delete customers you haven't been in touch with for 1, 2, 3 or 5 years. It is off until an admin turns it on. A customer is deleted the same way as when you delete them yourself.

1. Click **Settings → General**.
2. In the **Old customers** card, choose a length in **Delete customers after**.
3. Read how many customers would be deleted first, then click **Save**.
4. Read the confirmation, then click **Turn on**. To change the length later, click **Save** in the confirmation instead.

To turn it off, choose **Never** and click **Save**. It takes effect at once.

A customer counts as out of touch since the latest message between you and them, in either direction, from a person or the AI, or their latest order, whichever is later. Internal notes don't count. A customer with no messages or orders counts from when they first appeared in Looma.

:::note
After every change that leaves the setting on, nobody is deleted for 7 days, and every admin gets an email with the length and the date of the first deletions. Turn it off before that date and nobody is deleted.
:::

After the 7 days, Looma deletes customers hourly, up to 200 an hour for your organization. Just before it deletes a customer, it checks again, so someone who has just written to you is kept. You can't undo a deletion. Only admins can see or change this setting.

## Whose conversation a chat is

Looma files a chat conversation under a customer only when the visitor proves who they are:

- they sign in on your website with an email your site verified, or sign in to your Shopify store, or
- they confirm a code that Looma emailed to the customer's address.

A visitor who chats first and signs in later starts a new chat. With their next message, the chats they had in that browser before signing in are filed under them too. The exception is a visitor who had typed a different email: it might be a shared computer, so those chats stay where they are.

### Email not confirmed

Anyone can type any email, so a typed one is no proof. When it belongs to a customer, the conversation appears on that customer's page marked **Email not confirmed**. A visitor you know only by the email they typed has a page of their own, where every chat carries the mark. Above the reply box, a warning tells you not to share the customer's orders or past conversations, because the visitor may be someone else.

Until the visitor proves who they are, Looma uses nothing about that customer in the conversation. SLA targets, rules, macros, suggested replies and AI answers ignore their metafields, metaobjects, orders and risk. When the visitor confirms a code sent to that address, the conversation is filed under the customer and the mark goes away.

Your customers never see this page. In the chat, a visitor sees only the conversation open in their own browser: typing a customer's email never shows them another one.

## Related

- [Recognize signed-in customers in the chat](../../integrations/identify-signed-in-customers/)
- [Keep details about customers with metafields](../metafields/)
- [Chat widget conversations](../../integrations/chat-widget-conversations/)
