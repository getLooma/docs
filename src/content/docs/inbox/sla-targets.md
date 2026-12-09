---
title: Set response-time targets (SLA)
description: Admins set first response and resolution targets by priority, channel or tag in Settings → SLA targets; Looma counts them in your business hours and warns you.
---

Admins set response-time targets in **Settings → SLA targets**. A target is a number of minutes
of business time for a first response, a resolution, or both. Looma counts the time, shows it on
each conversation in the inbox, and warns your team before a conversation misses a target.

## Before you start

- To change SLA targets, you need the admin role. Other members see the settings as read-only.
- Create the [tags](../tags/) you want to use as conditions first.

## Set your business hours

1. Go to **Settings → SLA targets**.
2. In **Business hours**, enter your **Time zone**, for example `Europe/Paris`.
3. For each day, check **Open** and set the hours from and to. Leave a day unchecked to close it.
4. Click **Save business hours**.

Targets count only inside these hours. With no business hours set, Looma counts around the
clock, in UTC. Click **Count around the clock** to go back to that.

A day's hours start and end on that day. For a shift that runs past midnight, enter two days, for
example Monday 22:00 to 24:00 and Tuesday 00:00 to 06:00. At least one day must be open.

### Add holidays

1. In **Holidays**, choose a **Date** and enter a **Holiday name**.
2. Click **Add holiday**.

Targets don't count on a holiday. You can add up to 100. Changing the hours or the holidays
recalculates the targets that are running.

## Create a policy

A policy says which conversations get which targets.

1. In **Policies**, click **New policy**.
2. Enter a **Name**.
3. Optionally narrow the policy with **Priority**, **Channel** or **Tag**. Each stays on **Any**
   unless you choose a value. A conversation must match every condition you set.
4. Enter **First response (minutes)**, **Resolution (minutes)**, or both. Each can be from 1 to
   525600.
5. Save the policy.

You can have up to 50 policies. Use the arrows to move a policy up or down, **Edit** to change
it, or **Delete** to remove it.

When a conversation arrives, the first policy in the list whose conditions all hold applies. A
conversation that matches no policy has no targets. Put your most specific policies first and a
policy with no conditions last.

:::note
A policy is matched once. Changing a conversation's priority or channel later doesn't move it to
another policy. A policy that depends on a tag also applies when the tag is added to a
conversation that has no targets yet.
:::

## How the time is counted

| Target             | Met when                                                              |
| ------------------ | --------------------------------------------------------------------- |
| **First response** | A member sends a reply, or Looma sends an AI reply to the customer    |
| **Resolution**     | The conversation's status becomes **Resolved** or **Closed**          |

- Internal notes and suggested replies that nobody sent don't meet the first response target.
  Neither does a reply whose delivery failed or bounced. If the reply that met the target fails,
  the target is unmet again and the time keeps running.
- The timer runs while the conversation is **Open**. It pauses on **Pending**, **Resolved** and
  **Closed**, and resumes with the time that was left when the conversation is **Open** again.
- A customer message doesn't change a running timer.

## See the timers in the inbox

Each conversation row with a running or paused target shows a badge for its most pressing target:

| Badge                   | Meaning                                                  |
| ----------------------- | -------------------------------------------------------- |
| **SLA due in 25 min**   | The time left, in business time                          |
| **SLA missed**          | The due time passed before the target was met            |
| **SLA paused**          | The conversation isn't open                              |

Check **Breaching soon** above the inbox list to show only the conversations that have used up
most of a target, so you can work on them first. You can [save it as a view](../saved-views/).
See [Filter the inbox](../filter-the-inbox/).

## Get warned

Looma raises an event when a target is at risk, after most of its time is used, and when it is
missed. Each event happens once per conversation and target.

- By default, the email goes to the member the conversation is assigned to, or to the admins
  while it's unassigned. Admins can change this, and each member can turn these emails off. See
  [Choose who gets notification emails](../../team/email-notifications/) and
  [Choose which emails you receive](../../team/your-email-settings/).
- The email names the target and the due time. It never includes what the customer wrote.
