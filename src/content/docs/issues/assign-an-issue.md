---
title: Assign an issue to a member or a team
description: Any member assigns an issue to one member or one team from the issue's page; the new owner is emailed and follows the issue while it is theirs.
sidebar:
  order: 2
---

Any member can give an issue an owner with the **Assignee** control on the issue's page. The owner
is one member, one team, or nobody. Looma emails the new owner, and they follow the issue for as
long as it is theirs.

## Before you start

- Any member can assign an issue, to themselves or to someone else.
- To assign to a team, the team has to exist. Admins create teams in the **Teams** section of
  **Settings**.

## Assign an issue

1. Click **Issues** in the sidebar and open the issue.
2. In **Assignee**, choose a team under **Teams** or a person under **Members**.

The control shows the new owner once the change is saved. If it can't be saved, the page says
"Could not change the assignee." and keeps the previous owner.

An issue has one owner at a time. Choosing a team removes the member who was assigned, and
choosing a member removes the team. To leave the issue with nobody, choose **Unassigned**.

## Who is told

When you assign an issue to a member:

- Looma emails that member, with a link to the issue. You aren't emailed when you assign an issue
  to yourself.
- The member follows the issue while they are its assignee.

When you assign an issue to a team:

- Looma emails every member of the team except you. The subject says the issue is assigned to
  their team and names the team.
- Every member of the team follows the issue while the team owns it. Someone who joins the team
  later follows its issues too, and someone who leaves the team stops.

In both cases, the other people who [follow the issue](../follow-and-mute-issues/) are emailed
about who it was assigned to. The emails don't carry anything a customer wrote.

To stop these emails for yourself, go to **Settings**, find **Issues assigned to me** in the
**Notifications** table and clear **Email me**.

## Find issues by assignee

The issues list shows each issue's owner in the **Assignee** column. A team has a people icon
before its name, and an issue with no owner says **Unassigned**.

Use **Assigned to** above the list to narrow it:

| Choice                 | Shows                                                           |
| ---------------------- | --------------------------------------------------------------- |
| **Anyone**             | Every issue                                                     |
| **Me**                 | Issues assigned to you                                          |
| **Unassigned**         | Issues with no member and no team                               |
| A team (**Teams**)     | Issues the team owns, not issues assigned to one of its members |
| A member (**Members**) | Issues assigned to that member                                  |

Click the **Assignee** column heading to sort by owner name. Unassigned issues come last in both
directions.

## When a member or a team goes away

- When a member is removed from the organization, their issues become unassigned.
- When a team is deleted, its issues become unassigned.

## Related

- [What an issue is](../what-is-an-issue/)
- [Follow or mute an issue](../follow-and-mute-issues/)
