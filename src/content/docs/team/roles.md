---
title: 'Roles: owner, admin and agent'
description: Every member is an admin or an agent; admins manage members and the organization's settings, and one admin, the owner, can transfer ownership.
sidebar:
  order: 2
---

Every member of an organization has one of two roles: **Admin** or **Agent**. Admins invite
people, manage members and change the organization's settings. Agents work in the inbox and on
issues. One admin is the organization's **Owner**: the person who created it, until they transfer
ownership to another member.

## What each role can do

| What                                                                      | Agent | Admin | Owner |
| ------------------------------------------------------------------------- | ----- | ----- | ----- |
| Reply to conversations, set their status, assignee and priority, tag them | Yes   | Yes   | Yes   |
| Follow issues                                                             | Yes   | Yes   | Yes   |
| See the members and the teams                                             | Yes   | Yes   | Yes   |
| Choose which notification emails you receive                              | Yes   | Yes   | Yes   |
| Invite people, resend and revoke invitations                              | No    | Yes   | Yes   |
| Change a member's role, remove a member                                   | No    | Yes   | Yes   |
| Create teams and choose their members and leads                           | No    | Yes   | Yes   |
| Choose who is emailed about each event                                    | No    | Yes   | Yes   |
| Change the organization's settings, such as tags and thresholds           | No    | Yes   | Yes   |
| Transfer ownership                                                        | No    | No    | Yes   |

An agent who opens **Settings** sees the notification settings, their own email settings and the
teams, with the note "Only an organization admin can change the organization's settings."

Being a team lead isn't a role. A lead can receive the [weekly insights email](../weekly-insights-email/). See [Create teams](../teams/).

## The owner

The owner has every admin power, and one more: transferring ownership. An organization has exactly
one owner.

- On the **Members** page, the owner's row reads **Owner** instead of a role, for everyone.
- Nobody can remove the owner or change the owner's role. To step down, the owner first transfers
  ownership.
- Invitations offer **Admin** and **Agent** only. Ownership is never given by an invitation.

## Transfer ownership

Only the owner can do this, and the organization needs at least one other member. Until it has
one, the page reads "To transfer ownership, invite a teammate first."

1. Click **Members** in the sidebar.
2. Click **Transfer ownership**.
3. In **New owner**, choose a member.
4. Click **Transfer ownership** to confirm. The page says, for example, "Jane Doe is now the
   owner." and her row reads **Owner**.

The new owner becomes an admin if they were an agent. You stay an admin, and can no longer
transfer ownership yourself.

If the transfer fails, Looma says why: "That person is no longer a member." if they left the
organization meanwhile, or "Only the owner can transfer ownership." if you no longer own it.

## Related

- [Invite people to your organization](../invite-members/)
- [Create teams](../teams/)
