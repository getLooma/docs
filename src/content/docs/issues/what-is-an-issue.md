---
title: What an issue is
description: An issue groups similar conversations about the same question, problem or request, with a kind, a severity, a status and a trend over time.
sidebar:
  order: 1
---

An issue is a group of similar conversations. When several customers write about the same thing,
Looma puts their conversations into one issue, so you see how often it happens, whether it is
growing, and who is looking after it. Each conversation in an issue counts as one occurrence.

## Why issues matter

One conversation tells you what one customer needs. An issue tells you what many customers need:
a late delivery that affects a whole region, a discount code that fails, a question your help
pages don't answer. With issues you can:

- see which problems come up most, and which are new;
- [assign an issue](../assign-an-issue/) to the member or team that owns it;
- [get an alert](../issue-alerts/) when an issue grows, spikes or comes back after you resolved
  it;
- [follow or mute](../follow-and-mute-issues/) an issue to control what you hear about it.

## How conversations are grouped

Looma groups conversations automatically, only for integrations that have AI on. As each
conversation is analysed, Looma compares it with the organization's issues. If it is close enough
to one, it joins that issue. If not, Looma creates a new issue for it.

Admins can change how close "close enough" is. See
[Set your organization's issue thresholds](../issue-alerts/#set-your-organizations-thresholds).

## Kind, severity and status

Every issue has three labels, shown in the issues list and at the top of the issue's page.

| Label        | Values                                           |
| ------------ | ------------------------------------------------ |
| **Kind**     | Question, Problem or Request                     |
| **Severity** | Low, Medium, High or Critical                    |
| **Status**   | Open, Acknowledged, Resolved, Regressed, Ignored |

Any member changes an issue's status with the **Status** control on the issue's page.

| Status           | What it means                                                                      |
| ---------------- | ---------------------------------------------------------------------------------- |
| **Open**         | Nobody has dealt with the issue yet.                                               |
| **Acknowledged** | Your team knows about the issue.                                                   |
| **Resolved**     | The cause is fixed. The page shows when the issue was resolved.                    |
| **Regressed**    | A resolved issue received a new conversation. Looma sets this status, not members. |
| **Ignored**      | The issue doesn't need attention. An ignored issue sends no alerts.                |

You can't choose **Regressed** yourself. When an issue has regressed, choose another status once
you have looked at it.

An issue that is suddenly growing also shows an **Escalating** badge next to its status. See
[Escalating issues](../issue-alerts/#escalating-issues).

## The issues list

**Issues** in the sidebar lists your organization's recurring issues, most recently seen first. A
recurring issue has 2 or more conversations. Issues you create by hand always show.

- **Show** switches between **Recurring issues** (the default) and **All issues**. The choice is
  kept in the page's address, so you can share the link.
- When the list hides issues, the page says how many, for example "3 smaller issues are hidden",
  with a **Show all** link. Before any issue recurs, the page reads "No recurring issues yet."
- **Search** finds issues by their title or description.
- Click a column heading to sort by it.
- **Assigned to** narrows the list to one owner. See
  [Find issues by assignee](../assign-an-issue/#find-issues-by-assignee).
- **Columns** chooses the columns to show. The list starts with **Issue**, **Kind**, **Severity**,
  **Status**, **Occurrences**, **Assignee** and **Last seen**. Your choice is remembered in your
  browser for each organization, and **Reset to defaults** restores the starting columns.
- The list shows 20 issues at a time. Click **Load more** for the next 20.

### On a phone

On a phone, the issues show as a list instead of a table. The search box and the **Filters**
button share one row above the list. Click **Filters** to open the **Filter and sort** panel. It
holds **Show**, **Assigned to** and **Sort by**, with a button that flips the sort direction.
Choosing **All issues** counts as a filter in use: it shows as a chip, and **Clear all** returns
to recurring issues.

## The trend over time

On an issue's page, the **Occurrences over time** card charts how many conversations joined the
issue in each period, with the total for the period.

- **Daily** shows the last 30 days. This is the view the card opens with.
- **Weekly** shows the last 12 weeks. Each week starts on a Monday.

Days and weeks are counted in UTC. When nothing joined the issue in the period, the card says
"No occurrences in this period."

The top of the page also shows the number of occurrences, and when the issue was first and last
seen.

## The conversations in an issue

The **Conversations** card on the issue's page lists conversations in the issue. Each shows its
subject, the summary from its conversation analysis, how closely it matched the issue as a
percentage, and when it joined. Click a subject to open the conversation.

To work through them in the inbox, click **Open in inbox**. See
[See the conversations of an issue](../../inbox/filter-the-inbox/#see-the-conversations-of-an-issue).

## Related

- [Assign an issue to a member or a team](../assign-an-issue/)
- [Follow or mute an issue](../follow-and-mute-issues/)
- [Issue alerts, escalating issues and regressions](../issue-alerts/)
- [Tag an issue's conversations automatically](../../inbox/tags/#tag-an-issues-conversations-automatically)
