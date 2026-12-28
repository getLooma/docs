---
title: Set a conversation's status, assignee and priority
description: Any member changes a conversation's status, assignee and priority from the selects at the top of the conversation page.
sidebar:
  order: 2
---

Any member sets a conversation's **Status**, **Assignee** and **Priority** from the selects at
the top of the conversation page. A change is saved as soon as you choose a value, and the inbox
filters use the new value.

## Change the status, assignee or priority

1. Open the conversation.
2. Choose a value in **Status**, **Assignee** or **Priority**.

| Select       | Values                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------ |
| **Status**   | **Open**, **Pending**, **Resolved** or **Closed**                                                            |
| **Assignee** | **Unassigned**, or any member of your organization; you appear as **Me**, with your name in brackets         |
| **Priority** | **None**, or a number from **1 (most urgent)** to **25**; a lower number is more urgent than a higher number |

If Looma can't save a change, the select keeps its previous value and says so next to it, for
example "Could not change the priority."

## What the status changes

The reply box is shown only while a conversation is **Open** or **Pending**. To reply to a
**Resolved** or **Closed** conversation, set it back to **Open** first.

## When a customer writes back

When a customer writes in a **Resolved**, **Closed** or **Pending** conversation, Looma sets it
back to **Open**, so it shows in your inbox again. The assignee, tags and priority stay as they
were. Conversations imported from earlier history, and ones that come from Gorgias, Dixa or
Zendesk, aren't reopened. Looma also emails your team when a customer is waiting. See
[Choose who gets notification emails](../../team/email-notifications/#customer-waiting-emails).

## Undo a macro's actions

A [macro](../macros/#apply-a-macros-actions) can set the status, the priority and the assignee
when you send a reply with it. To undo one of those changes, choose the previous value in these
selects.

## Related

- [Filter the inbox](../filter-the-inbox/) by status, assignee or priority.
- [Tag conversations](../tags/).
