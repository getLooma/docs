---
title: Choose which emails you receive
description: Each member turns notification emails on or off per event, narrows them to their own issues or a minimum severity, and can get a daily digest.
sidebar:
  order: 5
---

You choose your own notification emails in **Settings → Notifications**, for each organization you belong to.
Turn each event on or off under **Email me**, then narrow what
reaches you in **My delivery**: only your own issues and conversations, only issues above a
severity, and a daily digest for the rest. Your choices never affect anyone else.

## Turn an event on or off

1. Go to **Settings → Notifications** and open the **My emails** tab.
2. In the event's row, check or clear **Email me**. The page confirms, for example
   "Thresholds crossed: you will not be emailed."

Every event is on until you clear it. Your choice always wins: with **Email me** cleared, you
aren't emailed about that event, even for an issue you follow or that is assigned to you. For
the list of events, see [Choose who gets notification emails](../email-notifications/).

When **Email me** is cleared and can't be changed, the reason is shown under it:

| Reason shown                                            | What it means                                                                 |
| ------------------------------------------------------- | ----------------------------------------------------------------------------- |
| "New-issue notifications are off for the organization." | An admin switched off **New issues** in **Settings → Notifications**.         |
| "No one is emailed about this."                         | **Email goes to** is **Nobody**.                                              |
| "Only admins are emailed about this."                   | **Email goes to** is **Admins only**, and you're an agent.                    |
| "You are not among the chosen teams and members."       | **Email goes to** is **Chosen teams and members**, and you aren't among them. |

Even then, you're still emailed about the updates of an issue you follow, unless you had
cleared **Email me** for that event yourself.

## Narrow your emails in My delivery

**My delivery** is on the **My emails** tab, under the notifications table. Each choice is saved as soon as you make it.

| Setting                                | Choices                                                                                                      | Default                            |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| **Email me about**                     | **Everything my settings above allow**, or **Only issues and conversations assigned to me or that I follow** | Everything my settings above allow |
| **Email me instantly about issues of** | **Any severity**, **Medium and up**, **High and up** or **Critical only**                                    | Any severity                       |
| **Less severe issues**                 | **Don't email me**, or **Send a daily digest (07:00 UTC)**                                                   | Don't email me                     |

These settings only ever remove emails. They never add an email that **Email me** and **Email
goes to** wouldn't send you.

### Only your own issues and conversations

With **Only issues and conversations assigned to me or that I follow**, you're emailed about:

- the issues you follow, including the ones you created and the ones assigned to you or to your
  team;
- escalations and SLA alerts about conversations assigned to you.

You no longer get emails about other issues and conversations, and none about new issues.

### A minimum severity for issues

**Email me instantly about issues of** applies to emails about an issue. Looma compares the
issue's severity when it sends the email. An issue below your minimum isn't emailed to you
instantly: it waits for your daily digest if you chose one, and is dropped otherwise.

Issues you follow or that are assigned to you always reach you instantly, whatever their severity.

**Less severe issues** can only be changed once the minimum is above **Any severity**. Until
then, the page explains: "At Any severity every issue is emailed instantly, so nothing waits for
a digest."

## Snoozed conversations waking

**Snoozed conversations waking** is a switch in **My delivery**. When it is on, Looma emails you
when a conversation assigned to you comes back from its snooze at the time you set. See
[Snooze a conversation](../../inbox/snooze-a-conversation/).

## The daily digest

With **Send a daily digest (07:00 UTC)**, the issues held back by your minimum severity arrive as
one email a day for each organization, from 07:00 UTC. Its subject reads, for example,
`[Acme Store] Your daily Looma digest: 3 updates`.

- The digest lists one line per update, grouped as new issues, thresholds crossed, regressions,
  escalating issues and mutes ended. Each line names the issue and links to it.
- An update in your digest is never also emailed to you instantly, and never listed in two
  digests.
- When the digest is sent, Looma leaves out issues deleted, ignored or muted since, and events
  you've cleared under **Email me**. If nothing is left, no digest is sent that day.
- Like every notification email, the digest never carries what customers wrote.

## Unsubscribe from an email

Every notification email ends with a link to stop them. It opens a page that asks
**Stop notification emails from Looma?** Click **Unsubscribe** to confirm. The unsubscribe button
of your email app does the same.

Unsubscribing turns off every notification email from that organization: each **Email me**
event and the daily digest. Your other organizations are unaffected.
To get emails again, turn them back on in **Settings → Notifications**.

## Related

- [Choose who gets notification emails](../email-notifications/)
