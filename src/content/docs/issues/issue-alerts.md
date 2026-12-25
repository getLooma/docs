---
title: Issue alerts, escalating issues and regressions
description: Looma emails your team when an issue reaches a conversation threshold, suddenly grows or comes back after it was resolved; set the thresholds here.
sidebar:
  order: 4
---

Looma emails your team when an issue reaches a set number of conversations, when it suddenly
grows (an escalating issue), and when a resolved issue comes back (a regression). Admins set the
organization's threshold, and any member can give one issue its own threshold, which then alerts
again at each step as the issue grows.

## The alerts at a glance

| Alert             | Sent when                                                                                             | Row in **Settings → Notifications** |
| ----------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------- |
| New issue         | Looma or a member creates an issue                                                                    | **New issues**                      |
| Threshold crossed | An issue's conversations within the alert window reach the organization's threshold, or its own steps | **Thresholds crossed**              |
| Back from mute    | A muted issue has received the conversations it was muted for                                         | **Thresholds crossed**              |
| Escalating        | An issue has far more conversations in the last 24 hours than usual                                   | **Escalating issues**               |
| Regression        | A resolved issue receives a new conversation                                                          | **Regressions**                     |

An issue whose status is **Ignored** sends no alerts, and neither does a
[muted issue](../follow-and-mute-issues/). Alert emails name the issue and link to it. They never
carry what customers wrote.

## Set your organization's thresholds

Only admins can change these settings.

1. Go to **Settings → Issue alerts**.
2. Change the values you need.
3. Click **Save thresholds**. The page confirms with "Thresholds saved."

| Setting                                                 | What it does                                                                                                     | Allowed values                | Default                         |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------- |
| **How similar conversations must be to share an issue** | The largest distance at which a conversation still joins its nearest issue. Above it, Looma creates a new issue. | Greater than 0 and at most 2  | 0.25                            |
| **Conversations before a threshold alert**              | How many conversations an issue needs within the alert window before Looma sends the threshold alert.            | A whole number from 1 to 1000 | 3                               |
| **Alert window (hours)**                                | The period in which an issue's conversations count toward the threshold.                                         | A whole number from 1 to 720  | 24                              |
| **Notify the team about each new issue**                | Whether Looma sends the new issue alert.                                                                         | Checked or unchecked          | Unchecked for new organizations |

A smaller distance gives more issues, each more specific. A larger one gives fewer,
broader issues.

Organizations created before this setting keep their choice for **Notify the team about each new
issue**.

With the organization's threshold, an issue alerts when the conversations it received within the
alert window reach the number you set. By default, that is 3 conversations in 24 hours. The alert
email says, for example, "3 conversations in the last 24 hours".

Looma alerts at most once per window. If the issue flares up again after that window, it alerts
again. Conversations older than the window don't count.

## Give one issue its own alert steps

Any member can set a threshold for a single issue. Use it for an issue you want to hear about
sooner, later, or more than once.

1. Click **Issues** in the sidebar and open the issue.
2. In **Alert me at**, enter a number of conversations from 1 to 1000. The greyed number in the
   empty field is the organization's threshold.
3. Click **Save alert**.

An issue with its own threshold alerts at that number, then again at each step: 2.5 times and
5 times the number, then each of those times 10, and so on. Steps are rounded up to a whole
number.

| You enter | The issue alerts at            |
| --------- | ------------------------------ |
| 10        | 10, 25, 50, 100, 250, 500, ... |
| 3         | 3, 8, 15, 30, 75, 150, ...     |

How the steps behave:

- Next to the field, the page says "Next alert at N conversations", or "No further alert due".
- Saving a threshold sends nothing by itself. If the issue is already past some steps, the next
  alert comes at the next step its conversations reach.
- If an issue passes several steps at once, Looma sends one alert, for the highest step.
- The alert says how many conversations the issue reached and which step that is.

To go back to the organization's threshold, click **Use the organization threshold**.

## Escalating issues

An issue is escalating when it suddenly grows. Looma flags an issue when both of these are true:

- it received at least 5 conversations in the last 24 hours;
- that is at least 3 times its daily average over the 7 days before.

Looma checks every hour. An issue with no earlier conversations escalates as soon as it has 5 in
24 hours, even before it reaches a threshold.

When an issue starts escalating:

- An **Escalating** badge appears next to its status, in the issues list and on its page.
- Looma sends one alert. It says how many conversations arrived in the last 24 hours, compared
  with the 7 days before.

Looma sends one alert for each spike. The spike ends, and the badge goes away, once the issue has
been below that level for 24 hours in a row. If it spikes again after that, Looma alerts again.

Issues whose status is **Resolved** or **Ignored** aren't flagged. If you resolve or ignore an
escalating issue, the badge goes away at the next check.

You can [mute an issue until it escalates](../follow-and-mute-issues/#mute-an-issue-until-it-escalates),
to hear nothing about it unless it spikes.

## Regressions

When an issue whose status is **Resolved** receives a new conversation, Looma changes its status
to **Regressed** and sends one alert. The alert says a resolved issue came back and gives its
number of conversations.

- More conversations on an issue that is already **Regressed** send no further regression alert.
- If you resolve the issue again and it comes back again, Looma sends a new alert.
- A muted issue still changes to **Regressed**, but sends no alert.

Members can't set **Regressed** themselves. Once you have looked at a regressed issue, set its
**Status** to **Open**, **Acknowledged**, **Resolved** or **Ignored**.

## Choose who is emailed

The table in **Settings → Notifications** has one row for each alert.

- **Email goes to** is the organization's choice, set by admins: **All members**, **Admins only**,
  **Nobody**, or **Chosen teams and members**. It starts on **All members**.
- **Email me** is your own choice for each alert. Clear it to stop that alert for yourself. Every
  alert email also has a link to stop them.

You are emailed when the organization's choice includes you and your own **Email me** is on.
People who [follow an issue](../follow-and-mute-issues/) are emailed about that issue's alerts
whatever the organization's choice, as long as their own **Email me** is on. This doesn't apply to
the new issue alert.

## Related

- [What an issue is](../what-is-an-issue/)
- [Follow or mute an issue](../follow-and-mute-issues/)
- [Assign an issue to a member or a team](../assign-an-issue/)
