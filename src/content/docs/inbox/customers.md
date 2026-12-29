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

Any member can delete a customer from their page. Deleting erases their name, email, phone and metadata, and the files in their conversations. Their messages disappear at once, then come back without personal details.

1. Click **Customers** in the sidebar, then click the customer.
2. Click **Delete customer**.
3. Read what the confirmation says goes and what stays, then click **Delete customer** again.

Looma shows "The customer was deleted" and takes you back to the list. You can't undo it.

Ratings, scores, dates and order counts stay in your reports. Conversations stay in your inbox.

Looma uses AI to take personal details, such as names, email addresses and phone numbers, out of the messages. Within a day the messages come back with those details removed, and the conversation shows "Personal details were removed from this conversation." Until then, and whenever the messages are deleted instead, the conversation shows "The messages in this conversation were deleted."

Looma deletes the messages instead of cleaning them when AI is off for the conversation's integration, or when the cleaning fails. The original text is deleted within 24 hours in every case.

AI can miss a detail, so the conversation is also disconnected from the customer.

Other organizations that know the same person keep what they hold.

If the customer writes to you again, they appear as a new customer, without the old conversations. When a customer or a store is erased at Shopify's request, Looma erases the orders, refunds and order actions it holds for them too.

## Show redacted customers

Deleted customers don't appear in the list. To see them, turn on **Show redacted customers** next to the filters. Each one shows as **Redacted customer**, with the time it was deleted, and no name, email, phone or conversation count. Search and filters never match a redacted customer. Turn the switch off to hide them again.

Open a redacted customer to see that their name, addresses and metadata are gone and their conversations stay in your inbox.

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
