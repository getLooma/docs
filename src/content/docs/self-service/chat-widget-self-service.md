---
title: Self-service in the chat widget
description: FAQ entries and flows answer common questions in the chat widget before a visitor writes to your team, and a visitor can always ask for a person.
sidebar:
  order: 1
---

Self-service answers common questions in your chat widget before a person is needed. Admins
write FAQ entries (a question and its answer) and flows (buttons that lead a visitor to an answer
or to a person) on the **Self-service** page. A visitor can always ask for a person.

## What it is

Self-service has two building blocks:

- An **FAQ entry** is a question with the answer you would give, in plain text, with up to three
  links. See [Write FAQ entries for the chat widget](../faq-entries/).
- A **flow** asks the visitor a question with buttons. Each button leads to another question, to
  an FAQ answer, or to a person. See [Build flows for the chat widget](../flows/).

Only admins see **Self-service** in the sidebar. Other members get the message "Only an
organization admin can manage self-service."

## What visitors see

When your organization has at least one enabled FAQ entry or one enabled, published flow, the
chat widget opens on a home view. Without any, it opens on the form that asks for a name and an
email, or on the message box if an admin
[turned the form off](../../integrations/manage-the-chat-widget/#choose-what-the-chat-asks-first).

The home view shows:

- **Search answers**: a search box over your enabled FAQ entries. It matches the words of each
  entry's question, answer and keywords. When nothing matches, the widget says "No answer
  matches. Message us and we will help."
- **Get help with**: your flows as buttons, in the order of your **Flows** list. The home view
  shows the first six.
- **Popular questions**: the FAQ entries you marked as suggested, up to five.
- **Message us**: the way to your team. It is always there.

When a visitor opens an answer, the widget shows the question, the answer and its links, then
asks "Did that answer your question?" The visitor clicks **Yes**, or **No, talk to a person** to
write to your team.

Everything you write is shown as plain text. Line breaks are kept, and a link opens in a new tab.

Changes you make can take up to two minutes to reach the widget.

## See what self-service answered

The **Self-service** page counts what the widget answered over the **Last 7 days** or the **Last
30 days**. The counts are approximate, because the widget reports them in batches.

| Count                         | What it counts                                                            |
| ----------------------------- | ------------------------------------------------------------------------- |
| **Answered without a person** | Answers a visitor marked **Yes**, on an FAQ entry or at the end of a flow |
| **Handed off to a person**    | Flows that ended with the visitor going to your team                      |
| **Searches with no results**  | Searches in the widget that matched no FAQ entry                          |

Two tables break the counts down, for the 20 most used of each:

- **FAQ entries**: how often each entry was **Viewed**, and how often visitors answered **Yes**
  (**Helpful**) or **No, talk to a person** (**Not helpful**).
- **Flows**: how often each flow was **Started**, **Resolved** (the visitor answered **Yes** to
  an answer in the flow) and **Handed off**.

An entry or a flow you deleted since stays in the tables as "Deleted entry" or "Deleted flow".
The counts hold no visitor, no search text and no conversation.

## Related

- [Write FAQ entries for the chat widget](../faq-entries/).
- [Build flows for the chat widget](../flows/).
