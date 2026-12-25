---
title: Set SLA targets and business hours
description: Admins set first response and resolution targets by priority, channel or tag in Settings, counted in the organization's business hours.
sidebar:
  order: 2
---

An SLA target is the time your team gives itself to send a first response to a conversation, or
to resolve it. Admins set targets as policies in **Settings → SLA and business hours**, along with
the business hours and holidays the targets are counted in. Looma then times each new
conversation and warns you before a target is missed.

## Before you start

- To change business hours, holidays and policies, you need the admin role. Other members see
  them read-only.
- A conversation that matches no policy has no SLA. Until you create a policy, nothing is timed.

## Set your business hours

Without business hours, timers count around the clock. With them, timers count only while you
are open.

1. Go to **Settings → SLA and business hours**.
2. Under **Business hours**, enter your **Time zone** as a region name, such as `Europe/Paris`.
   An offset such as `UTC+3` isn't accepted.
3. For each weekday, check **Open** and set the **From** and **To** times, or uncheck it for a
   closed day. At least one day must be open. The form starts with Monday to Friday, 09:00 to
   17:00.
4. Click **Save business hours**. The page confirms with "Business hours saved."

A day's hours start and end on that day. For a shift that runs past midnight, give it as two
days: the evening on the first day and the early morning on the next.

To go back to counting around the clock, click **Count around the clock**.

## Add holidays

A holiday is a closed day in your time zone. Timers don't count on it.

1. Under **Holidays**, choose the **Date** and enter a **Holiday name** of up to 80 characters.
2. Click **Add holiday**.

An organization has at most 100 holidays, one per day. To remove one, click **Delete** next to
it.

When you change the business hours or the holidays, Looma works out the due times of the
running timers again.

## Create a policy

A policy says which conversations it covers and how long the team has.

1. Under **Policies**, click **New policy**.
2. Enter a **Name** of up to 80 characters, such as "Urgent".
3. Optionally narrow the policy with a **Priority**, a **Channel** or a **Tag**. Leave **Any
   priority**, **Any channel** and **Any tag** to cover every conversation.
4. Enter **First response (minutes)**, **Resolution (minutes)** or both. Each is from 1 to
   525,600 minutes of business time.
5. Click **Create policy**.

An organization has at most 50 policies.

## Put the policies in order

When a conversation arrives, Looma goes down the list and applies the first policy whose
conditions all hold. Put the most specific policies first, and a policy with no condition last
as the catch-all. Use **Up** and **Down** to move a policy.

For example, with these policies in this order:

| Policy   | Condition            | First response | Resolution |
| -------- | -------------------- | -------------- | ---------- |
| Urgent   | Priority 1           | 30 min         | 240 min    |
| Chat     | Channel: chat widget | 60 min         | none       |
| Everyone | None                 | 480 min        | 2,880 min  |

a priority 1 email conversation gets the Urgent targets, a chat widget conversation gets the Chat
target, and any other conversation gets the Everyone targets.

A conversation is matched once. After its timers have started, changing its priority doesn't
move it to another policy. If only a tag policy can match, the timers start shortly after the
tag is added to the conversation.

## Edit or delete a policy

- Click **Edit** next to a policy, make the change and click **Save policy**. Conversations
  already under the policy keep the targets they started with.
- Click **Delete** next to a policy to remove it. Timers it already started keep running.
- Deleting a [tag](../../inbox/tags/) also deletes the policies that have that tag as their
  condition.

## What happens next

New conversations that match a policy show a timer in the inbox. See
[how SLA timers and alerts work](../sla-timers/) for when a timer runs, pauses and is met, and
for who is warned.
