---
title: Turn AI on or off
description: Admins turn AI on or off for the whole organization and for each integration from Settings → AI settings; replies and the inbox keep working.
sidebar:
  order: 1
---

Admins choose where Looma uses AI in **Settings → AI settings**: one switch for the whole
organization, and one for each integration. AI runs for a conversation only when both the
organization's switch and its integration's switch are on. Turning AI off never stops your team
from replying.

## What AI does in Looma

With AI on, Looma analyses conversations, writes suggested replies and groups conversations
into issues. Suggested replies wait for a member to click **Send**. The AI answers chat visitors
itself only if an admin also switches that on. See
[Let the AI answer chat visitors](../ai-answers-in-chat/).

To do this, Looma sends the conversations of each integration with AI on to its AI providers.
Conversations of integrations with AI off are not sent.

## Before you start

- You need the admin role. Other members can open the page and see what is on, but not change it.

## Turn AI on

1. Go to **Settings → AI settings**.
2. Under **AI for the organization**, turn on **Use AI in this organization**.
3. Under **Connectors**, turn on each integration that should use AI. Each switch shows the
   integration's name and type, such as "Support (Email)".

When you turn an integration on, Looma analyses its conversations from the last 24 hours. New
customer messages are then analysed as they arrive.

While your organization uses AI, a new integration that brings in conversations starts with AI on.
Its setup shows "AI is on for this connector", with a link to its settings. Notification-only
connectors, such as Linear, Slack notifications and Discord notifications, start with AI off.
Turning AI on for the organization doesn't change integrations you already connected.

Each integration has its own switch, and no two share one:

- **A Shopify store's switch** covers the chat on that store. If you connected several stores, each
  store's chat follows its own switch.
- **The chat widget's switch** covers the chat on your other websites and apps.
- A store chat that started before stores had their own switch (December 31, 2026) keeps following
  the chat widget's switch.

You can turn AI on or off for any integration from its own settings page, with **AI for this
connector**.

If you can't turn a switch on, get in touch with Looma.

## Turn AI off

- **For one integration:** turn its switch off under **Connectors**, or turn off **AI for this
  connector** on its settings page.
- **For the whole organization:** turn off **Use AI in this organization**. This turns AI off for
  every integration at once. An integration whose own switch is still on shows "AI is off for the
  organization, so this connector does not use it."

## Choose whether your conversations help improve Looma's AI

Looma keeps copies of resolved conversations, with personal details taken out, to test and improve its AI. This is on unless an admin turns it off.

To turn it off, open **Settings → AI settings** and turn off **Use our conversations to improve Looma's AI**. New messages are then left out. Messages sent while it was on can still be used.

A Shopify store is asked separately. See [Connect your Shopify store](../../integrations/connect-shopify/#choose-whether-the-store-helps-improve-loomas-ai).

## What happens while AI is off

- No new analysis or suggested reply for those conversations. The **Analysis**
  panel says why, for example "AI is off for this organization."
- A suggested reply that was waiting is no longer shown.
- An analysis made earlier is still shown, marked "The analysis below is from before AI was turned
  off."
- Replies, internal notes, status changes and the rest of the inbox keep working.

Turn the switch back on to start again.

## Related

- [What a conversation analysis shows](../conversation-analysis/)
- [Use a suggested reply](../suggested-replies/)
