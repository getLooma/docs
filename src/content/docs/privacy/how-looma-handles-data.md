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

| What                               | Where it comes from                                                                |
| ---------------------------------- | ---------------------------------------------------------------------------------- |
| The customer's name and email      | What a visitor types in the chat widget before their first message                 |
| Conversations                      | The messages between the customer and your team, including internal notes          |
| Conversation analyses              | Looma's reading of each conversation, while AI is on: a summary, intent and scores |
| Suggested replies and issues       | Written and grouped by Looma while AI is on                                        |
| Your team's work on a conversation | Its status, assignee, priority, tags and any corrections to its analysis           |

The chat widget tells visitors, before they start, that your team handles the conversation through
Looma and that their email is used only to reach them about it. The widget remembers a visitor in
their browser for up to 30 days. See [Chat widget conversations](../../integrations/chat-widget-conversations/).

## What Looma keeps about your members

For each member, Looma keeps the name, email address and profile picture from the account they sign
in with, the organizations they belong to and their role in each, and their notification
choices.

## What is sent to AI providers

With AI on, Looma sends a conversation to its AI providers to analyse it, write a suggested reply
and group it into an issue. Looma doesn't sell your data or use it for advertising.

AI runs for a conversation only when an admin has turned it on for both the organization and the
conversation's integration. A new integration starts with AI off.

- Conversations of an integration with AI off are not sent.
- When an admin turns AI off, Looma stops sending that integration's new messages. Analyses made
  earlier stay in your organization and are marked "The analysis below is from before AI was
  turned off."
- Suggested replies are only suggestions. Nothing reaches a customer until a member clicks
  **Send**.

See [Turn AI on or off](../../ai/turn-ai-on-or-off/).

## Who in your organization can see what

| What                                                   | Who can see it                        |
| ------------------------------------------------------ | ------------------------------------- |
| Conversations, customers, analyses and issues          | Every member of your organization     |
| The **Members** page: names, email addresses and roles | Every member of your organization     |
| **AI settings**: whether AI is on                      | Every member; only admins change them |
| Your own notification choices                          | You                                   |

Members of other organizations never see your conversations or customers. A person you remove from
your organization loses access to it. See [Roles: owner, admin and agent](../../team/roles/).

## When a customer asks about their data

If a customer asks you for a copy of their data, or to erase it, write to
[Looma support](https://getlooma.io/support). When Looma erases a customer, it removes their
name, email address and the text of their conversations, and keeps only counts and ids that identify
no one. Their conversation pages then read "This conversation was redacted".

## Related

- [Privacy policy](https://getlooma.io/legal/privacy)
- [Turn AI on or off](../../ai/turn-ai-on-or-off/)
- [What a conversation analysis shows](../../ai/conversation-analysis/)
