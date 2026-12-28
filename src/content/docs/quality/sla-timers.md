---
title: How SLA timers and alerts work
description: An SLA timer runs while a conversation is open, pauses while it waits, and raises one at-risk alert and one missed alert per target.
sidebar:
  order: 3
---

When a new conversation matches an [SLA policy](../sla-targets/), Looma starts one timer for each
target the policy sets: first response, resolution or both. A timer counts business time while
the conversation is open. Looma marks a target at risk once 80% of its time is used, and missed
when the time runs out.

## When a timer runs, pauses and is met

| Conversation status           | Timer                                                    |
| ----------------------------- | -------------------------------------------------------- |
| **Open**                      | Runs, until its target is met                            |
| **Pending**                   | Paused. The time already used is kept.                   |
| **Resolved** or **Closed**    | Paused for first response. The resolution target is met. |
| **Open** again, after a pause | Runs again, with the business time that was left         |

A [snoozed conversation](../../inbox/snooze-a-conversation/) is **Pending**, so its timers are paused until it wakes.

A paused timer is never missed. A message from the customer doesn't change a timer.

**The first response target** is met by the first reply to the customer from a member.
These don't meet it:

- an internal note;
- a suggested reply that nobody sent;
- a reply that failed to deliver or bounced. If the reply that met the target fails later and no
  other reply reached the customer, the target is unmet again and the timer goes on.

**The resolution target** is met when the conversation is set to **Resolved** or **Closed**, and
it stays met.

A target that is met after its time ran out still counts as missed.

## Timers in the inbox

Each conversation with an open target shows a badge in the inbox. When it has two, the badge
shows the more pressing one.

| Badge                 | Meaning                                              |
| --------------------- | ---------------------------------------------------- |
| **SLA due in 25 min** | The target is running, with the time that is left    |
| **SLA missed**        | The target's time ran out                            |
| **SLA paused**        | The conversation isn't open, so the timer is waiting |

Hover over the badge to see which target it is and when it is due, in your own time zone.

To see only the conversations with a target at risk that isn't missed yet, check **Breaching
soon** in the [inbox filters](../../inbox/filter-the-inbox/). A
[saved view](../../inbox/saved-views/) keeps this filter like any other.

## See why a conversation has its SLA

Open the conversation. The **SLA** card shows the policy it got, each target with the time it is due,
and whether it is met, missed or paused. When customer data decided the policy, the card says so, such
as "Because Plan is Enterprise".

## Who gets the alerts

Looma raises each alert once per conversation and target: one when the target is at risk, and one
when it is missed. If the target is met before the at-risk email goes out, no email is sent.

In **Settings → Notifications**, the rows **SLA targets at risk** and **SLA targets
missed** set who is emailed:

- **Email goes to** is the organization's choice, set by an admin. It starts as **Assignee
  (admins if unassigned)**: the member the conversation is assigned to, or the admins when it
  has no assignee. The other choices are **All members**, **Admins only**, **Nobody** and
  **Chosen teams and members**.
- **Email me** is each member's own switch. A member who turns it off isn't emailed, and nobody
  is emailed in their place.

The email names the target and its due time. It doesn't include the conversation's subject.

## Related

- [Set SLA targets and business hours](../sla-targets/).
- [Set a conversation's status, assignee and priority](../../inbox/conversation-settings/).
