---
title: Follow or mute an issue
description: Follow an issue to be emailed about its updates, or mute it until it receives a number of new conversations or until it starts escalating.
sidebar:
  order: 3
---

Click **Follow** on an issue's page to be emailed about its updates, even if your organization's
settings wouldn't email you. To quiet an issue your team already knows about, mute it until it
receives a number of new conversations, or until it suddenly grows. Any member can do both.

## Follow an issue

1. Click **Issues** in the sidebar and open the issue.
2. Click **Follow**. The button changes to **Unfollow**, and your name appears after
   **Subscribers**.

As a subscriber you are emailed when the issue:

- crosses an [alert threshold](../issue-alerts/);
- starts [escalating](../issue-alerts/#escalating-issues);
- [regresses](../issue-alerts/#regressions) after it was resolved;
- comes back from a mute;
- is assigned to someone.

You get these emails even when the organization's setting for that event leaves you out, for
example when it emails admins only. You get one email for each event, never two.

Your own choices still apply. If you cleared **Email me** for an event in
**Settings → Notifications**, you aren't emailed about that event for any issue.

### Who follows an issue automatically

- The member an issue is [assigned to](../assign-an-issue/), while it is theirs.
- Every member of the team an issue is assigned to, while the team owns it.
- The member who created an issue by hand.

### Stop following

Click **Unfollow**. It removes you from the issue's subscribers, including when the issue is
assigned to you or your team. You stop getting the emails you get as the issue's assignee or
subscriber. Your organization's notification settings may still email you about the issue.

If the issue is assigned to you or your team, Looma asks "You're assigned to this issue. Stop
getting its alerts?" first. Click **Unfollow** to confirm, or **Cancel** to stay subscribed.

Following the issue again subscribes you again. So does a new assignment to you or your team.

### Hear only about your own issues

In **Settings → Notifications**, under **My delivery**, choose **Only issues and conversations assigned to me or
that I follow** for **Email me about**. Issue emails then reach you only for issues you're
subscribed to: the ones you follow, and the ones assigned to you or your team unless you
unfollowed them.

## Mute an issue until more conversations arrive

Use this when an issue is known and a few more conversations change nothing, but a lot more
would.

1. Open the issue.
2. In **Mute until**, enter how many more conversations the issue has to receive, from 1 to 1000.
3. Click **Mute**. The page says, for example, "Muted until 5 more conversations", and counts
   down as conversations arrive.

While the issue is muted, Looma sends no alert about it: not when it crosses a threshold, not when
it regresses, and not when it escalates.

When the issue has received that many conversations, the mute ends and Looma sends one alert to
say the issue is back from mute. It goes to the people who get **Thresholds crossed** alerts, and
to the issue's subscribers. An issue whose status is **Ignored** comes out of the mute without an
alert.

## Mute an issue until it escalates

Turn on **Mute until escalating** to pause alerts about the issue until it suddenly grows. The
page says "Muted until it escalates".

While this mute is on, Looma sends no threshold or regression alerts about the issue. When Looma
flags the issue as [escalating](../issue-alerts/#escalating-issues), it sends the escalating alert
and turns the mute off.

You can't turn this mute on while the issue is escalating. The switch is disabled and says
"Escalating now: available once this spike has ended."

## Unmute an issue

Click **Unmute**. It clears every mute on the issue at once, and the page says "Not muted".

The two mutes work independently, and an issue can have both. The page then says, for example,
"Muted until 5 more conversations and it escalates".

:::note
Muting doesn't change an issue's status. To silence an issue for good, set its **Status** to
**Ignored**.
:::

## Related

- [Issue alerts, escalating issues and regressions](../issue-alerts/)
- [Assign an issue to a member or a team](../assign-an-issue/)
