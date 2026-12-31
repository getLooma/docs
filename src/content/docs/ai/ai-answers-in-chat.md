---
title: Let the AI answer chat visitors
description: Admins let the AI answer chat widget visitors from your FAQ entries, optionally limit its answers, and let it tell verified customers their order status.
sidebar:
  order: 6
---

Looma's AI can answer visitors in your chat widget by itself, using your enabled FAQ entries. It
hands the conversation to your team when it is unsure or the visitor asks for a person. Admins
turn it on for the chat widget. It is off until you do.

## Before you start

- You need the admin role.
- AI must be on for the chat widget or, for the chat on a Shopify store, for that store. See [Turn AI on or off](../turn-ai-on-or-off/).
- Add and enable at least one [FAQ entry](../../self-service/faq-entries/). The AI answers only
  from your enabled entries.

## Turn on AI answers

1. Click **Integrations** in the sidebar, then **Chat widget** under **Connections**.
2. In **Install and settings**, switch on **AI answers visitors**.
3. Under **Answers per conversation**, optionally limit how many answers the AI may give in
   one conversation: 1, 2, 3, 5, 10, 20, 50 or 100. The default is **No limit**.

With no limit, the AI keeps answering until it is unsure, the topic is one you always hand off,
or the visitor asks for a person. A limit you saved earlier stays as it is. Chat widgets that
used the old default of 3 answers now have no limit.

These settings apply to every chat, on your website and on your Shopify stores. To stop the AI on one
store only, turn off **AI for this connector** on that store's page.

The AI settings page shows whether AI answers are on, for every member.

## What visitors see

The widget tells visitors that answers may come from an AI assistant and that they can ask for a
person at any time. The AI's messages are labeled **AI assistant**.

The AI hands the conversation to your team when:

- it can't answer from your FAQ entries, or it is unsure;
- the visitor asks for a person;
- the visitor sends a file. See [Files in the chat widget](../../integrations/files-in-chat/);
- the conversation reaches the limit you set, if you set one;
- the conversation is about a topic you chose to always hand off. See
  [Guide the AI and test its answers](../guide-the-ai/).

Every answer counts as AI usage.

## Tell verified customers their order status

If your Shopify store is connected, the AI can also tell a customer the status of their own
orders. The customer first proves they own the email they ordered with. A customer who is
[signed in to your website](../../integrations/identify-signed-in-customers/), with an email your
site has verified, skips steps 2 and 3.

1. On the chat widget's page, in **Install and settings**, switch on **AI tells verified
   customers their order status**. The switch needs a connected Shopify store.
2. When a visitor asks about an order, the AI asks for the email they ordered with. The visitor
   types it under **Email you ordered with** and clicks **Send code**.
3. Looma emails a 6-digit code to that address. The visitor types it under **6-digit code from
   your email** and clicks **Confirm**.
4. The AI then answers with the orders placed with that email: the order number, the date, whether
   it has shipped, and the carrier and tracking.

The AI never shares amounts, payment details or addresses. Refunds, returns, cancellations and
address changes still go to your team.

A code works for 10 minutes and allows 5 tries. A visitor can ask for up to 3 codes an hour in a
conversation. Once confirmed, the email stays verified for that conversation for 24 hours. See
[How Looma handles your data](../../privacy/how-looma-handles-data/).

## Related

- [Guide the AI and test its answers](../guide-the-ai/)
- [Write FAQ entries for the chat widget](../../self-service/faq-entries/)
- [Manage the chat widget](../../integrations/manage-the-chat-widget/)
