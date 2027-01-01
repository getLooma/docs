---
title: Set SLA targets and business hours
description: Admins set first response and resolution targets by customer data, priority, channel or tag, counted in the organization's business hours.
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
3. Optionally narrow the policy with a **Customer metafield**, a **Priority**, a **Channel** or a **Tag**.
   Leave them all on **Any** to cover every conversation.
4. Enter **First reply within**, **Resolved within** or both, in **minutes** or **hours** of business
   time. Each is at most 8,760 hours.
5. Click **Create policy**.

An organization has at most 50 policies.

## Choose targets by customer data

Give some customers faster targets, for example by their plan or membership tier. The policy reads a
[metafield](../../inbox/metafields/), or a field of a [metaobject](../../inbox/metaobjects/) several
customers share.

1. In the policy, choose it under **Customer metafield**. A metaobject's fields are named after it, such as
   **Team → Tier** or **Company → Contracts → Renewal date**. When a customer has several, one that fits is enough. If you have none yet, click **Define a metafield**.
2. Choose how to compare it. The choices depend on its type:
   - text or dropdown: **is one of**, with up to 20 values, or **has a value**;
   - number: **is at least**, **is at most** or **has a value**;
   - date: **is on or after**, **is on or before** or **has a value**.
3. Enter or choose the value, and finish the policy as usual. Looma offers the values your customers have,
   with how many customers have each.

When a value changes, the open conversations of the customers it concerns move to the policy that fits now,
within about a minute. Targets not yet met or missed start again from that moment. If no policy fits
anymore, the conversation keeps the targets it has. The conversation shows which policy it got and why.

## Put the policies in order

When a conversation arrives, Looma goes down the list and applies the first policy whose
conditions all hold. Put the most specific policies first, and a policy with no condition last
as the catch-all. To move a policy, open its menu and choose **Move up** or **Move down**.

For example, with these policies in this order:

| Policy     | Condition            | First reply | Resolution |
| ---------- | -------------------- | ----------- | ---------- |
| Enterprise | Plan is Enterprise   | 30 min      | 4 h        |
| Chat       | Channel: chat widget | 1 h         | none       |
| Everyone   | None                 | 8 h         | 48 h       |

a customer on the Enterprise plan gets the Enterprise targets on every channel. Other customers get
the Chat target in the chat widget, and the Everyone targets anywhere else.

After a conversation's timers have started, changing its priority doesn't move it to another policy.
Only a change to the customer's data does. If only a tag policy can match, the timers start shortly after the
tag is added to the conversation.

## Edit or delete a policy

- Click **Edit** next to a policy, make the change and click **Save policy**. Conversations
  already under the policy keep the targets they started with.
- To remove a policy, open its menu and choose **Delete**. Timers it already started keep running.
- Deleting a [tag](../../inbox/tags/) also deletes the policies that have that tag as their
  condition.

## What happens next

New conversations that match a policy show a timer in the inbox. See
[how SLA timers and alerts work](../sla-timers/) for when a timer runs, pauses and is met, and
for who is warned.
