---
title: Send an office-hours auto-reply
description: Admins turn on a per-channel auto-reply that tells customers who write outside your business hours when your team is back.
---

When a customer writes outside your business hours, the office-hours auto-reply tells them when
your team is back. Admins turn it on for each channel. It is off until you do.

## Before you start

- You need the admin role.
- Set your business hours and time zone in [SLA targets](../../quality/sla-targets/). Without
  business hours, Looma never sends the auto-reply.

## Turn it on

1. Open the channel's integration page, such as the chat widget, email, a Meta channel or a phone
   channel.
2. Switch on **Office-hours auto-reply**.
3. Edit the **Auto-reply text**, up to 1,000 characters. Write `{next_open}` where the time your
   team is back should appear.
4. If you changed the text while the switch was on, click **Save text**.

The starting text is "Thanks for your message. Our team is away right now and will be back
`{next_open}`. We will answer you then." `{next_open}` is shown in your organization's time zone.

## When it is sent

- A customer's first message in a conversation, written outside your business hours, gets the
  reply. Later messages in that conversation never get another.
- Messages written during business hours get nothing.
- Imported history never triggers it.
- It never counts as a first response for your [SLA timers](../../quality/sla-timers/).
