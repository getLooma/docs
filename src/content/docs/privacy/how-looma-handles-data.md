---
title: How Looma handles your data
description: What Looma keeps about your customers and members, what it sends to AI providers when AI is on, and who in your organization can see it.
---

Looma keeps your customers' conversations and the details your chat widget collects, so your team
can answer them. It sends conversations to its AI providers only for integrations where an admin
turned AI on. Only members of your organization can see your conversations and customers.

Your organization decides why it collects its customers' data and is responsible for it. Looma
processes that data on your behalf. The [privacy policy](https://getlooma.io/legal/privacy) has the
full details.

## What Looma keeps about your customers

| What                               | Where it comes from                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| The customer's name and email      | What a visitor types in the chat widget before the first message or later, if you ask |
| Conversations                      | The messages between the customer and your team, including internal notes             |
| Conversation analyses              | Looma's reading of each conversation, while AI is on: a summary, intent and scores    |
| Suggested replies and issues       | Written and grouped by Looma while AI is on                                           |
| Your team's work on a conversation | Its status, assignee, priority, tags and any corrections to its analysis              |

The chat widget tells visitors, before they start, that your team handles the conversation through
Looma and that their email is used only to reach them about it. The widget remembers a visitor in
their browser for up to 30 days. See [Chat widget conversations](../../integrations/chat-widget-conversations/).

Looma permanently deletes conversations in Spam after 30 days. See
[Mark spam and block senders](../../inbox/spam-and-blocked-senders/).

## What Looma keeps about your members

For each member, Looma keeps the name, email address and profile picture from the account they sign
in with, the organizations they belong to and their role in each, and their notification
choices.

## What is sent to AI providers

With AI on, Looma sends a conversation to its AI providers to analyse it, write a suggested reply
and group it into an issue. If an admin also switches on AI answers for the chat widget, it sends
visitors' questions to answer them. Looma doesn't sell your data or use it for advertising.

AI runs for a conversation only when an admin has turned it on for both the organization and the
conversation's integration. While the organization uses AI, a new integration that brings in
conversations starts with AI on, and an admin can turn it off.

- Conversations of an integration with AI off are not sent.
- When an admin turns AI off, Looma stops sending that integration's new messages. Analyses made
  earlier stay in your organization and are marked "The analysis below is from before AI was
  turned off."
- Suggested replies are only suggestions: they wait for a member to click **Send**. If an admin
  switches on AI answers, the AI answers chat visitors itself. See
  [Let the AI answer chat visitors](../../ai/ai-answers-in-chat/).

See [Turn AI on or off](../../ai/turn-ai-on-or-off/).

## Improving Looma's AI

Unless an admin turns it off, Looma keeps a copy of your resolved conversations to test and improve its AI. Before a copy is kept, names, email addresses, phone numbers, links, order numbers and other personal details are taken out. Files, pictures, internal notes and orders are never copied, and neither are conversations with a safety concern.

A copy isn't linked to your organization, your customers or the original conversation. Looma doesn't sell copies or give them to other organizations.

Admins turn this off in **Settings → AI settings**. After that, new messages aren't used; messages sent while it was on can still be used. For a connected Shopify store, Looma does this only if an admin said yes for that store. See [Turn AI on or off](../../ai/turn-ai-on-or-off/#choose-whether-your-conversations-help-improve-looma-s-ai).

## When you delete a customer

Any member can delete a customer. Looma deletes their name, email, phone and files, and keeps their conversations without personal details. See [Delete a customer](../../inbox/customers/#delete-a-customer).

## Page performance

To measure how fast the Looma app loads and responds, your browser sends Looma a few measurements
when you leave or hide a page. One example is how long the page took to appear. Each report names
the kind of page, for example the inbox, and not its address. The report itself doesn't set a
cookie and doesn't include your name, your organization or the conversation or customer you were
viewing.
Looma records the measurements only as totals for each kind of page.

## Who in your organization can see what

| What                                                   | Who can see it                        |
| ------------------------------------------------------ | ------------------------------------- |
| Conversations, customers, analyses and issues          | Every member of your organization     |
| The **Members** page: names, email addresses and roles | Every member of your organization     |
| **AI settings**: whether AI is on                      | Every member; only admins change them |
| Your own notification choices                          | You                                   |

Members of other organizations never see your conversations or customers. A person you remove from
your organization loses access to it. See [Roles: owner, admin and agent](../../team/roles/).

## Related

- [Privacy policy](https://getlooma.io/legal/privacy)
- [Turn AI on or off](../../ai/turn-ai-on-or-off/)
- [What a conversation analysis shows](../../ai/conversation-analysis/)
