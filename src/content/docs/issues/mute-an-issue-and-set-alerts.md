---
title: Mute an issue and set its alerts
description: Quiet a known issue until it grows, set the number of conversations that alerts you, and learn when Looma flags an issue as escalating.
sidebar:
  order: 2
---

On an issue's page you can quiet the issue until it matters again, and choose how many
conversations trigger an alert. Looma also flags an issue when it suddenly grows.

## Before you start

Any member can mute an issue and change its alerts. A muted issue sends no email. An issue
whose status is **Ignored** sends none either.

## Mute until more conversations arrive

1. Open the issue and find the mute control.
2. Under **Mute until N more conversations**, enter a number from 1 to 1000.
3. Mute the issue. The control says how many more conversations it waits for.

When the issue has received that many more conversations, the mute ends and Looma sends one
**Issue back from mute** alert to the people who get threshold emails. Click **Unmute** to end
the mute sooner.

## Mute until the issue escalates

Turn on **Mute until escalating** in the same control. The issue stays quiet until Looma flags it
as escalating, then the mute ends and you get the escalating alert. The control describes the mute
as "it escalates".

While an issue is escalating, the switch is off and disabled. It works again once the spike ends.

**Unmute** clears all of an issue's mutes together.

## Set when an issue alerts you

By default an issue alerts at your organization's **Occurrences before escalation** number. To use
a different number for one issue:

1. Open the issue.
2. Enter a number from 1 to 1000 in **Alert me at N conversations**.
3. Save. The page shows the next alert count.

Clear the field to go back to the organization's number.

With your own number, the issue alerts again as it grows. If you enter 10, alerts come at 10, 25,
50, 100, 250, 500 and so on. The email names the step it reached. If an issue jumps past several
steps at once, you get one alert for the highest.

## Regressions and escalating issues

- **Regressions.** When a resolved issue receives a new conversation, its status becomes
  **Regressed** and Looma emails the team.
- **Escalating issues.** When an issue gets at least 5 conversations in 24 hours, and at least three
  times its daily average of the previous week, Looma shows an **Escalating** badge next to its status
  on the issue page and in the issues table, and emails the team once for that spike. A new
  spike is flagged again only after 24 hours below the line.

Admins choose who is emailed about each event in
[Choose who gets notification emails](../../team/email-notifications/).

## Related

- [Assign and follow an issue](../assign-and-follow-an-issue/)
