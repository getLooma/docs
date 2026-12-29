---
title: Ask customers for an NPS score
description: Admins turn on NPS surveys to ask customers, by email or in the chat, how likely they are to recommend your organization.
sidebar:
  order: 8
---

An NPS survey asks a customer how likely they are to recommend your organization, from 0 to 10,
with an optional comment. Looma sends it some days after a conversation is resolved. NPS surveys
are off until an admin turns them on.

A satisfaction survey rates one conversation. An NPS survey rates your organization.

## Before you start

- You need the admin role to change settings. Every member can read them.
- To send surveys by email, your organization needs a verified support address.

## Turn on NPS surveys

1. Open **Settings**, then **Satisfaction surveys**.
2. In the NPS section, switch on **Send NPS surveys**.
3. Choose where to ask: by email, in the chat, or both. Email is on by default. The chat is off.
4. Optionally change the timing, then save. Looma shows **NPS survey settings saved.**

| Setting                                        | Default  | Range          |
| ---------------------------------------------- | -------- | -------------- |
| Ask after resolving                            | 14 days  | 1 to 90 days   |
| Ask the same customer again after              | 180 days | 90 to 730 days |
| Pause between a satisfaction and an NPS survey | 3 days   | 0 to 30 days   |

## Who is asked, and when

- Resolving an email or chat widget conversation schedules a survey for its customer. A customer
  has at most one survey scheduled.
- Looma doesn't ask customers who opted out, were blocked, or were asked within the "ask again"
  time. Conversations in Spam, automatic messages and imported history schedule nothing.
- When the survey is due, Looma waits while the customer has an open conversation. It also waits
  during the pause around a satisfaction survey.
- The email has one link per score, from 0 to 10, and a **Don't ask me again** link. Each link
  works once, for 7 days.
- In the chat, the question appears on the visitor's next visit for up to 30 days. Chat remembers
  visitors who are not signed in for at most 30 days, so with a delay of 30 days or more they
  never see the question.

**Don't ask me again** stops both NPS and satisfaction surveys for that customer.

## See the results

**Insights** shows the NPS score, the three groups, the response rate and the latest comments.

- The score is the percentage of 9 and 10 answers minus the percentage of 0 to 6 answers.
- Looma shows a score from 5 answers.
- Answers count by the date they were given.
- In the chat, "sent" means the question was on offer, so the response rate reads lower than for
  email.

The [organization download](../../team/download-or-delete-your-organization/) includes the NPS
answers and settings. A customer's data export includes the surveys they were sent. Erasing a
customer removes their comment and keeps the score.

## Related

- [Insights](../insights/)
