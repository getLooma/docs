---
title: Find a customer and their conversations
description: The Customers page lists the people who wrote to you, newest first, and each customer's page gathers their conversations, metafields and orders.
sidebar:
  order: 18
---

**Customers** in the sidebar lists the people who wrote to you, with the latest conversation first. Open a customer to see all their conversations, their metafields and their orders in one place. Any member can use it.

Looma is not a CRM. You can't add, import, merge or delete customers here. Customers appear when they write to you.

## Who is listed

A customer is listed when they have a conversation outside Spam and you know their name, email or phone. Each row shows:

- the name, or the email or phone when there is no name;
- how many conversations they have, and how many are open;
- up to two of the metafields shown on conversations.

People who never wrote to you, such as other buyers in your store, aren't listed. A chat visitor who left no name, email or phone isn't listed either; their conversation stays in the inbox.

## Search and filter customers

1. Click **Customers** in the sidebar.
2. Type a name, email or phone in **Search customers**.
3. To narrow the list, add up to three conditions on metafields or metaobject fields, as in [Filter the inbox](../filter-the-inbox/).

Search and conditions work together. For example, filter on **Plan** is **Pro** and search "dana" to see only the Pro customers named Dana.

## Open a customer's page

Click a customer in the list, or click their name in a conversation. The page shows:

- their conversations outside Spam, newest first, each opening the conversation;
- their [metafields](../metafields/);
- the [metaobjects](../metaobjects/) they are linked to, which are read only;
- the names, emails and phones you know for them, and where each came from;
- their order history and risk, when a store is connected.

Any member can set or clear a metafield on this page, as in a conversation. Names, emails, phones and metaobjects are read only.

## Whose conversation a chat is

Looma files a chat conversation under a customer only when the visitor proves who they are:

- they sign in on your website with an email your site verified, or sign in to your Shopify store, or
- they confirm a code that Looma emailed to the customer's address.

If a visitor signs in partway through a chat, the earlier conversations from the same browser are filed under that customer with the visitor's next message. The exception is a visitor who had typed a different email: that might be a shared computer, so those conversations stay where they are.

### Email not confirmed

When a visitor only types an email that belongs to a customer, Looma doesn't trust it. The conversation appears on that customer's page marked **Email not confirmed**. Above the reply box, a warning tells you not to share the customer's orders or past conversations, because the visitor may be someone else.

Until the visitor proves who they are, Looma uses nothing about that customer in the conversation. SLA targets, rules, macros, suggested replies and AI answers ignore their metafields, metaobjects, orders and risk. When the visitor signs in, the conversation is filed under the customer and the mark goes away.

A visitor sees only the chat of the browser session they are using. Typing a customer's email never shows them another conversation.

## Related

- [Recognize signed-in customers in the chat](../../integrations/identify-signed-in-customers/)
- [Keep details about customers with metafields](../metafields/)
