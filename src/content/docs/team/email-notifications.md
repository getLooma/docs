---
title: Choose who gets notification emails
description: Admins choose, for each event in Settings → Notifications, whether email goes to all members, admins only, chosen teams and members or nobody.
sidebar:
  order: 4
---

Looma emails your team when something needs attention, such as a new issue or a conversation that
needs a person. In the **Notifications** section of **Settings**, admins choose who is emailed
about each event under **Email goes to**. Each member then chooses for themselves under
**Email me**.

## Before you start

- To change **Email goes to**, you need the admin role. Other members see the choice as text.
- Every member sees the table and sets their own **Email me** column. See
  [Choose which emails you receive](../your-email-settings/).

## The events

| Event                                | Looma emails when                                                                              | Email goes to, by default       |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------- |
| **New issues**                       | Looma or a member creates an issue                                                             | All members                     |
| **Conversations that need a person** | A conversation analysis says a conversation needs a person                                     | All members                     |
| **Thresholds crossed**               | An issue reaches the number of conversations set in **Conversations before a threshold alert** | All members                     |
| **Regressions**                      | A resolved issue receives a new conversation                                                   | All members                     |
| **Escalating issues**                | An issue suddenly gets far more conversations than usual                                       | All members                     |
| **SLA targets at risk**              | A conversation is about to miss one of your response-time targets                              | Assignee (admins if unassigned) |
| **SLA targets missed**               | A conversation missed one of your response-time targets                                        | Assignee (admins if unassigned) |
| **Issues assigned to me**            | An issue is assigned to you, or to a team you belong to                                        | Only the assignee               |

Some events have extra rules:

- **New issues** are emailed only while **Notify the team about each new issue** is on. Admins
  find it under **Settings → Thresholds → Edit thresholds**, next to **Conversations before a
  threshold alert**. The member who creates an issue by hand isn't emailed about it.
- An issue whose status is **Ignored**, or that is muted, sends no email.
- Looma doesn't email about a conversation or an issue whose latest customer message is more than
  24 hours old, for example when older conversations are imported.

## Choose who is emailed about an event

1. Go to **Settings** and find the **Notifications** section.
2. In the event's row, choose a value in **Email goes to**. The page confirms, for example
   "Conversations that need a person: email goes to admins only."

| Email goes to                       | Who is emailed                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| **All members**                     | Every member of the organization                                                                  |
| **Admins only**                     | Every admin, the owner included                                                                   |
| **Nobody**                          | No one, except the members who follow the issue                                                   |
| **Chosen teams and members**        | The teams and members you choose                                                                  |
| **Assignee (admins if unassigned)** | The SLA events only: the member the conversation is assigned to, or every admin while it has none |

**Issues assigned to me** always goes to the assignee only, so it has no choice.

### Send an event to chosen teams and members

1. Choose **Chosen teams and members** in the event's row.
2. Click **Choose recipients**.
3. In **Recipients for** the event, check the teams and the members who get the email.
4. Click **Save recipients**. The row shows how many you chose, for example "1 team, 2 members".

A member who is chosen and is also in a chosen team gets one email, not two. If you choose
nobody, no one is emailed. To create teams, see [Create teams](../teams/).

## Members who follow an issue

A member who follows an issue is emailed about its updates whatever **Email goes to** says, even
**Nobody**. This covers thresholds crossed, regressions, escalating issues and assignments.
New issues aren't updates, so they follow **Email goes to** only.

A member follows an issue when they click **Follow** on its page, when they create it, when it's
assigned to them, and while it's assigned to their team. Each person gets one email per event,
even if they also follow the issue.

## What the emails contain

Each email names your organization and what happened in its subject, for example
`[Acme Store] New issue: Refund not received`. It links to the issue or the conversation, to your
notification settings, and to a link that stops these emails.

Notification emails never carry what customers wrote. An email about a conversation that needs a person names
only "a conversation" and links to it.

## Related

- [Choose which emails you receive](../your-email-settings/)
- [Create teams](../teams/)
