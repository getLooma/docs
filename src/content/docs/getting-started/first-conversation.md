---
title: What happens to your first conversation
description: A conversation appears in the inbox when it arrives. With AI turned on, Looma analyses it, groups it into an issue and drafts a suggested reply.
sidebar:
  order: 3
---

A conversation appears in the inbox when an integration delivers it or when someone logs it by
hand. When AI is on for your organization and for the integration the conversation came from,
Looma then analyses the conversation, groups it into an issue and drafts a suggested reply. AI
is off in a new organization until an admin turns it on.

## How a conversation arrives

- **From an integration.** Each integration you connect delivers its conversations to the inbox.
  The inbox lists the organization's conversations, newest first.
- **By hand.** Click **Log a conversation** in the inbox for a phone call, a walk-in, or a
  message from a channel Looma doesn't connect. Enter the **Customer email** and the
  **Message**, and optionally the **Customer name** and a **Subject**, then click **Create
  conversation**. A logged conversation is a record: you can't send a message from it, unless the
  customer writes in it later. You can add [internal notes](../../inbox/internal-notes/).

Everything in the inbox works without AI: you can open the conversation, reply to it,
[set its status, assignee and priority](../../inbox/conversation-settings/) and
[tag it](../../inbox/tags/).

## Turn on AI

An admin turns AI on for the organization and for each integration. See
[Turn AI on or off](../../ai/turn-ai-on-or-off/).

## Conversation analysis

Open the conversation. The **Analysis** card shows the
[conversation analysis](../../ai/conversation-analysis/), what Looma made of it:

- the kind of conversation (question, problem or request), and whether Looma recommends
  escalating it;
- a summary, and what the customer wants under **Customer wants**;
- topics, and **Suggested next steps**;
- **Sentiment** and **Language**;
- meters for **Urgency**, **Frustration**, **Churn risk** and **Confidence**.

Until the conversation is analysed, the card says "No analysis yet." If AI is off for the
conversation, the card says what is off, for example "AI is off for this organization.", and
admins get an **AI settings** link.

If the analysis got something wrong, click **Edit** on the card to
[correct it](../../ai/correct-an-analysis/).

## Issues

Looma groups conversations about the same question, problem or request into one issue, so you
can see how often it comes back. The conversation's **Issues** card links to the issue, with its
status, kind and severity. Until the conversation is grouped, the card says "Not bucketed yet."

A conversation joins the nearest existing issue when it is close enough to it. Otherwise Looma
creates a new issue. Admins set how close is close enough, and whether the team hears about each
new issue, in the [thresholds](../setup-wizard/#step-5-thresholds-and-notifications).

## Suggested replies

When Looma has drafted a reply to the customer's message, it appears above the reply box,
labelled **AI suggestion**.

- Click **Use** to put the suggested reply in the reply box. You can edit it before you send it.
- Click **Discard** to remove it.
- Click **Helpful** or **Not helpful** to rate it.

Nothing is sent to the customer until you send the reply yourself. See
[Use a suggested reply](../../ai/suggested-replies/).

## Related

- [Set up your organization with the setup wizard](../setup-wizard/).
- [Filter the inbox](../../inbox/filter-the-inbox/) by status, assignee, priority or tag.
- [Reply with a macro](../../inbox/macros/).
