---
title: Send an office-hours auto-reply
description: Admins turn on a per-channel auto-reply that tells customers who write outside your business hours when your team is back.
sidebar:
  order: 4
---

When a customer writes outside your business hours, the office-hours auto-reply tells them when
your team is back. Admins turn it on for each channel. It is off until you do.

## Before you start

- You need the admin role.
- Set your business hours and time zone in [SLA targets](../../quality/sla-targets/). Without
  business hours, Looma never sends the auto-reply.

## Turn it on

1. Open the channel's integration page: the chat widget, email or Slack.
2. Edit the **Auto-reply text**, up to 1,000 characters. Write `{next_open}` where the time your
   team is back should appear.
3. Switch on **Office-hours auto-reply**. Switching it on saves the text.

To change the text while the auto-reply is on, edit it and click **Save text**.

The starting text is "Thanks for your message. Our team is away right now and will be back
`{next_open}`. We will answer you then." Customers see `{next_open}` as the day and time in your
organization's time zone, for example "Monday 14 Dec at 09:00 (America/Toronto)".

## What a chat visitor sees

On the chat widget, the visitor sees the auto-reply in the chat window, as a notice from your
team without a name. It appears while the window is open, with no reload. Auto-replies sent
before this change stay hidden from the visitor.

## When it is sent

- The first customer message in a conversation that is written outside your business hours gets
  the reply. It isn't always the conversation's first message.
- A conversation gets the reply at most once. A customer who starts several conversations while
  your team is away gets it only once.
- Resolved and closed conversations never get it.
- Holidays count as outside your business hours.
- Messages written during business hours get nothing.
- Imported history never triggers it.
- It never counts as a first response for your [SLA timers](../../quality/sla-timers/).
