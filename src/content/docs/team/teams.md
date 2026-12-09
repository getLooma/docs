---
title: Create teams
description: Admins group members into teams in Settings, mark team leads, and then send notification emails or assign issues to a team instead of one person.
sidebar:
  order: 3
---

A team is a named group of your organization's members, such as "Billing" or "Returns". Admins
create teams in the **Teams** section of **Settings**. You can then send a notification email to
chosen teams, and assign an issue to a team so that its members hear about it.

## Before you start

- To create, rename or delete a team, or choose its members and leads, you need the admin role.
- Every member sees the teams and who is in each one. A lead is marked "(lead)" after their name.

## Create a team

1. Go to **Settings** and find the **Teams** section.
2. Enter a **Team name**.
3. Click **Create team**. The team appears in the list, with "No members yet".

A name is at most 80 characters, and two teams can't share a name, whatever their case. An
organization has at most 50 teams.

## Choose the members and leads

1. Next to the team, click **Members**.
2. In **Members of** the team, check each member who belongs to it. Uncheck the ones to take out.
3. To make a member a lead, check **Lead** next to their name. Only a member of the team can be
   its lead, and a team can have several leads.
4. Click **Save members**.

When [Auto QA](../../quality/auto-qa/) is on, a lead also sees the Auto QA scores of the team's
members. Naming the first lead can email every member and starts a notice period first.

A team has at most 200 members, and only members of your organization can be added. A person
removed from the organization leaves all of its teams.

## Rename or delete a team

- To rename a team, click **Rename**, change the **Team name** and click **Save team**.
- To delete a team, click **Delete**, then **Delete team** to confirm. Notification emails chosen
  for the team stop going to its members. Deleting a team can't be undone.

## Choose who hears what

Teams decide who is told about what:

- **Notification emails.** For each event in the notifications table, an admin can choose
  **Chosen teams and members** and tick the teams that get the email. See
  [Choose who gets notification emails](../email-notifications/).
- **Issues assigned to a team.** On an issue's page, the assignee control lists the teams before
  the members. When an issue is assigned to a team, each member of the team gets an email saying
  it was assigned to their team, except the member who assigned it. While the issue stays with the
  team, its members follow it and are emailed about its updates. A member added to the team later
  follows the team's issues too, and a member taken out stops following them.

Each member's own email settings still apply. For example, a member who cleared **Email me** for
**Issues assigned to me** gets no email when an issue is assigned to their team. See
[Choose which emails you receive](../your-email-settings/).

## Related

- [Roles: owner, admin and agent](../roles/)
- [Choose who gets notification emails](../email-notifications/)
